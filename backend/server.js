const express = require('express');
const cors = require('cors');
const SlidingWindowLog = require('./utils/RateLimiter');
const randomRoute = require('./routes/random');

const app = express();
const PORT = 5000;

app.use(cors());

// --- CONFIGURATION ---
// Create the limiter instance (5 requests per 10 seconds)
const randomApiLimiter = new SlidingWindowLog(2, 5);

// Create the Middleware function using the instance
const rateLimitMiddleware = (req, res, next) => {
    const clientIp = req.ip; 
    
    if (randomApiLimiter.tryAccess(clientIp)) {
        next(); // Allowed, proceed to the route
    } else {
        res.status(429).json({ 
            error: "Too Many Requests", 
            message: "Slow down! Try again in a few seconds." 
        });
    }
};

// --- CRITICAL PART ---
// This is the specific line that applies rate limiting ONLY to this route
// Any request to '/api/random' must pass 'rateLimitMiddleware' first.
app.use('/api/random', rateLimitMiddleware, randomRoute);

// Example: Other routes (like Login) would NOT be affected by this limiter
app.get('/', (req, res) => {
    res.send("Home page - No limits here!");
});

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});