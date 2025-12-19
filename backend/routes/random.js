const express = require('express');
const router = express.Router();

// The actual business logic
router.get('/', (req, res) => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    
    // Simulate slight network delay
    setTimeout(() => {
        res.json({ number: randomNum });
    }, 100);
});

module.exports = router;