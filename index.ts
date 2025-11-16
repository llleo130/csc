import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { SecurityScanner } from './scanner';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
const corsOptions = {
  origin: process.env.CORS_ORIGIN 
    ? process.env.CORS_ORIGIN.split(',')
    : '*', // Allow all origins in development, restrict in production
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());

// Serve static files from frontend directory (for production deployment)
// Uncomment the following lines if you want to serve frontend from backend:
// const frontendPath = path.join(process.cwd(), '../frontend');
// app.use(express.static(frontendPath));

const scanner = new SecurityScanner();

// Главная страница API
app.get('/', (req: Request, res: Response) => {
  res.json({
    name: 'SafeLinker API',
    version: '1.0.0',
    description: 'API for URL and website security scanning',
    endpoints: {
      'POST /api/scan': 'Scan URL for security',
      'GET /health': 'Server health check'
    },
    usage: {
      method: 'POST',
      url: '/api/scan',
      body: {
        url: 'string (URL to scan)'
      }
    }
  });
});

// API endpoint для сканирования URL
app.post('/api/scan', async (req: Request, res: Response) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'URL is required' });
    }

    console.log(`Scanning URL: ${url}`);
    const result = await scanner.scanUrl(url);
    
    res.json(result);
  } catch (error: any) {
    console.error('Error scanning URL:', error);
    res.status(500).json({ error: 'Error scanning URL' });
  }
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`🚀 SafeLinker Backend running on port ${PORT}`);
  console.log(`📡 API available at: http://localhost:${PORT}`);
});

