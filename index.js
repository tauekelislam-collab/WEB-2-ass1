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
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Invalid Input</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container result">
                    <h1>Invalid Input</h1>

                    <p class="error">
                        Please enter positive numbers for weight and height.
                    </p>

                    <a href="/" class="back-btn">Try Again</a>
                </div>
            </body>
            </html>
        `);
    }

    const bmi = weight / (height * height);

    let category;
    let colorClass;

    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        colorClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        colorClass = 'overweight';
    } else {
        category = 'Obese';
        colorClass = 'obese';
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container result">

                <h1>Your BMI Result</h1>

                <p class="subtitle">
                    Body Mass Index
                </p>

                <div class="bmi-value">
                    ${bmi.toFixed(2)}
                </div>

                <div class="category ${colorClass}">
                    ${category}
                </div>

                <a href="/" class="back-btn">
                    Calculate Again
                </a>

            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
});