import axios from 'axios';
import * as tls from 'tls';
import whois from 'whois-json';

interface SSLInfo {
  valid: boolean;
  expires: string;
}

interface ScanResult {
  domain: string;
  status: string;
  ssl: SSLInfo;
  domainAge: string;
  redirects: string[];
  pageSize: string;
  responseTime: string;
  risks: string[];
  summary: string;
}

export class SecurityScanner {
  private suspiciousKeywords = [
    'eval',
    'unescape',
    'atob',
    'fromCharCode',
    'document.write',
    'innerHTML',
    'outerHTML',
    'execScript',
    'Function(',
    'setTimeout(',
    'setInterval(',
    '<script',
    'javascript:',
    'onerror=',
    'onclick=',
  ];

  private extractDomain(urlString: string): string {
    try {
      const parsed = new URL(urlString);
      return parsed.hostname.replace('www.', '');
    } catch {
      return urlString.replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace('www.', '');
    }
  }

  private async checkSSL(domain: string): Promise<SSLInfo> {
    return new Promise((resolve) => {
      try {
        const socket = tls.connect(443, domain, { rejectUnauthorized: false }, () => {
          const cert = socket.getPeerCertificate();
          socket.end();

          if (!cert || !cert.valid_to) {
            resolve({
              valid: false,
              expires: 'N/A',
            });
            return;
          }

          const expires = new Date(cert.valid_to);
          const now = new Date();
          const valid = expires > now;

          resolve({
            valid,
            expires: expires.toISOString().split('T')[0],
          });
        });

        socket.on('error', () => {
          resolve({
            valid: false,
            expires: 'N/A',
          });
        });

        socket.setTimeout(5000, () => {
          socket.destroy();
          resolve({
            valid: false,
            expires: 'N/A',
          });
        });
      } catch {
        resolve({
          valid: false,
          expires: 'N/A',
        });
      }
    });
  }

  private async getDomainAge(domain: string): Promise<string> {
    try {
      const whoisData = await whois(domain);
      
      if (!whoisData || !whoisData.creationDate) {
        const text = JSON.stringify(whoisData).toLowerCase();
        const datePatterns = [
          /creation date[:\s]+(\d{4}-\d{2}-\d{2})/i,
          /created[:\s]+(\d{4}-\d{2}-\d{2})/i,
          /registered[:\s]+(\d{4}-\d{2}-\d{2})/i,
        ];

        for (const pattern of datePatterns) {
          const match = text.match(pattern);
          if (match) {
            const creationDate = new Date(match[1]);
            const ageInMonths = Math.floor((Date.now() - creationDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
            return `${ageInMonths} months`;
          }
        }

        return 'Unknown';
      }

      const creationDate = new Date(whoisData.creationDate);
      const ageInMonths = Math.floor((Date.now() - creationDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
      
      return `${ageInMonths} months`;
    } catch (error) {
      return 'Unknown';
    }
  }

  async scanUrl(urlString: string): Promise<ScanResult> {
    const domain = this.extractDomain(urlString);
    const risks: string[] = [];
    const redirects: string[] = [];

    if (!urlString.startsWith('http://') && !urlString.startsWith('https://')) {
      urlString = 'https://' + urlString;
    }

    let status = 'Unknown';
    let pageSize = '0 KB';
    let responseTime = '0 ms';
    let htmlContent = '';

    const startTime = Date.now();
    try {
      const response = await axios.get(urlString, {
        maxRedirects: 10,
        timeout: 10000,
        validateStatus: () => true,
        transformResponse: [(data) => data],
      });

      responseTime = `${Date.now() - startTime} ms`;
      status = response.status.toString();

      const finalUrl = response.request?.res?.responseUrl || response.config?.url || urlString;
      if (finalUrl !== urlString) {
        redirects.push(finalUrl);
      }

      if (response.headers?.location) {
        const location = response.headers.location;
        if (!redirects.includes(location)) {
          redirects.push(location);
        }
      }

      htmlContent = typeof response.data === 'string' ? response.data : JSON.stringify(response.data);
      const sizeInBytes = Buffer.byteLength(htmlContent, 'utf8');
      const sizeInKB = (sizeInBytes / 1024).toFixed(2);
      pageSize = `${sizeInKB} KB`;
    } catch (error: any) {
      responseTime = `${Date.now() - startTime} ms`;
      if (error.response) {
        status = error.response.status.toString();
      } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
        status = 'Connection Error';
        risks.push('Failed to connect to the website');
      } else {
        status = 'Error';
        risks.push('Error occurred while requesting the URL');
      }
    }

    const ssl = await this.checkSSL(domain);
    if (!ssl.valid) {
      risks.push('SSL certificate is invalid or missing');
    }

    const domainAge = await this.getDomainAge(domain);
    const ageMatch = domainAge.match(/(\d+)/);
    if (ageMatch) {
      const ageInMonths = parseInt(ageMatch[1]);
      if (ageInMonths < 3) {
        risks.push('Domain is very new (less than 3 months old)');
      }
    }

    if (redirects.length > 3) {
      risks.push(`Too many redirects detected (${redirects.length})`);
    }

    const responseTimeMs = parseInt(responseTime.replace(' ms', ''));
    if (responseTimeMs > 1500) {
      risks.push(`Response time is too long (${responseTime} > 1500ms)`);
    }

    if (status !== '200') {
      risks.push(`Non-standard response status: ${status}`);
    }

    const suspiciousScripts = this.checkSuspiciousScripts(htmlContent);
    if (suspiciousScripts.length > 0) {
      risks.push(`Suspicious patterns detected in code: ${suspiciousScripts.slice(0, 3).join(', ')}`);
    }

    const riskCount = risks.length;
    let summary: string;
    if (riskCount === 0) {
      summary = 'Low';
    } else if (riskCount <= 2) {
      summary = 'Medium';
    } else {
      summary = 'High';
    }

    return {
      domain,
      status,
      ssl,
      domainAge,
      redirects,
      pageSize,
      responseTime,
      risks,
      summary,
    };
  }

  private checkSuspiciousScripts(html: string): string[] {
    const found: string[] = [];
    const lowerHtml = html.toLowerCase();

    for (const keyword of this.suspiciousKeywords) {
      if (lowerHtml.includes(keyword.toLowerCase())) {
        found.push(keyword);
      }
    }

    return found;
  }
}

