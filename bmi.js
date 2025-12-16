const express = require('express');
const router = express.Router();


const path = require('path');

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

router.post('/calculate-bmi', (req, res) => {
    const height = parseFloat(req.body.height);
    const weight = parseFloat(req.body.weight);

    if (!height || height <= 0 || !weight || weight <= 0) {
        return res.send(`
            <p style="color:red">Height and weight must be positive numbers</p>
            <a href="/">Go back</a>
        `);
    }

    const bmi = weight / (height * height);
    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'blue';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi < 29.9) {
        category = 'Overweight';
        color = 'orange';
    } else {
        category = 'Obese';
        color = 'red';
    }

    res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>BMI Result</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="container">
        <h2>Your BMI Result</h2>
        <p><strong>BMI:</strong> ${bmi.toFixed(2)}</p>
        <p class="result" style="color:${color}">${category}</p>
        <a href="/">Calculate again</a>
    </div>
</body>
</html>
    `);
});

module.exports = router;
