// Get API URL from config.js
const API_URL = window.SafeLinkerConfig?.API_URL || 'http://localhost:3001/api/scan';

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Handle Enter key in input
document.getElementById('urlInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        scanUrl();
    }
});

async function scanUrl() {
    const urlInput = document.getElementById('urlInput');
    const scanButton = document.getElementById('scanButton');
    const buttonText = document.getElementById('buttonText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const results = document.getElementById('results');
    const errorMessage = document.getElementById('errorMessage');

    const url = urlInput.value.trim();

    if (!url) {
        showError('Please enter a URL to scan');
        return;
    }

    // Show loading state
    scanButton.disabled = true;
    buttonText.textContent = 'Scanning...';
    loadingSpinner.style.display = 'inline-block';
    results.classList.add('hidden');
    errorMessage.classList.add('hidden');

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url }),
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        displayResults(data);
        
        // Scroll to results
        setTimeout(() => {
            results.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    } catch (error) {
        console.error('Error:', error);
        showError('Error connecting to backend API. Please check that the backend is deployed and the API_URL in config.js is correct.');
    } finally {
        // Reset button state
        scanButton.disabled = false;
        buttonText.textContent = 'Start Scan';
        loadingSpinner.style.display = 'none';
    }
}

function displayResults(data) {
    const results = document.getElementById('results');
    results.classList.remove('hidden');

    // Set domain in header
    document.getElementById('resultDomain').textContent = data.domain;

    // Overall rating
    const ratingBadge = document.getElementById('ratingBadge');
    const ratingText = data.summary === 'Low' ? 'Low Risk' : 
                      data.summary === 'Medium' ? 'Medium Risk' : 'High Risk';
    ratingBadge.textContent = ratingText;
    ratingBadge.className = 'rating-badge ' + data.summary.toLowerCase();

    // Security
    const sslStatus = document.getElementById('sslStatus');
    sslStatus.textContent = data.ssl.valid ? '✅ Valid' : '❌ Invalid';
    sslStatus.className = 'detail-value ' + (data.ssl.valid ? 'success' : 'danger');
    
    const sslExpires = document.getElementById('sslExpires');
    sslExpires.textContent = data.ssl.expires === 'N/A' ? 'N/A' : 
        new Date(data.ssl.expires).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });

    // Domain
    document.getElementById('domainValue').textContent = data.domain;
    document.getElementById('domainAge').textContent = data.domainAge;
    
    const statusCode = document.getElementById('statusCode');
    statusCode.textContent = data.status;
    if (data.status === '200') {
        statusCode.className = 'detail-value success';
    } else if (data.status.startsWith('4') || data.status.startsWith('5')) {
        statusCode.className = 'detail-value danger';
    } else {
        statusCode.className = 'detail-value warning';
    }

    // Performance
    document.getElementById('responseTime').textContent = data.responseTime;
    document.getElementById('pageSize').textContent = data.pageSize;

    // Redirects
    const redirectsList = document.getElementById('redirectsList');
    if (data.redirects && data.redirects.length > 0) {
        redirectsList.innerHTML = data.redirects
            .map(url => `<div class="info-item">${url}</div>`)
            .join('');
    } else {
        redirectsList.innerHTML = '<div class="info-item">No redirects detected</div>';
    }

    // Risks
    const risksList = document.getElementById('risksList');
    if (data.risks && data.risks.length > 0) {
        risksList.innerHTML = data.risks
            .map(risk => `<div class="info-item risk-item">${risk}</div>`)
            .join('');
    } else {
        risksList.innerHTML = '<div class="info-item" style="border-left-color: var(--success); background: #f0fdf4;">✅ No serious risks detected</div>';
    }
}

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}
