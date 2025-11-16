// Configuration file for SafeLinker Frontend
// Change this to your backend URL after deploying backend to any Node.js hosting service

window.SafeLinkerConfig = {
    // Backend API URL
    // You can host backend on: Render.com, Railway.app, Fly.io, Heroku, etc.
    // Example URLs:
    // - Render: 'https://safelinker-backend.onrender.com/api/scan'
    // - Railway: 'https://safelinker-backend.up.railway.app/api/scan'
    // - Fly.io: 'https://safelinker-backend.fly.dev/api/scan'
    // - Or any other Node.js hosting service
    API_URL: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:3001/api/scan'  // Local development
        : 'https://safelinker-backend.onrender.com/api/scan' // Replace with your backend URL!
};

