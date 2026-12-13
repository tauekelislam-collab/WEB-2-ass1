const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body?.weight);
    const height = Number(req.body?.height);

    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h1>Invalid Input</h1>
            <p>Please enter positive numbers for weight and height.</p>
            <a href="/">Try Again</a>
        `);
    }

    const bmi = weight / (height * height);

    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    res.send(`
        <h1>Your BMI Result</h1>
        <h2>BMI: ${bmi.toFixed(2)}</h2>
        <h3>Category: ${category}</h3>
        <a href="/">Calculate Again</a>
    `);
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
});