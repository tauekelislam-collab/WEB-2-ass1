# Assignment 1 · BMI Calculator

**Student** Tauyekel Islam  
**Group** SE-2508  
**Course** Web Technologies 2 (Back End)

## Objective

Build a web application that receives weight in kilograms and height in metres, validates both values on the server, and returns a BMI value and a colour-coded category.

## Run locally

With Node.js and npm installed, open a terminal in the project directory and run these commands.

```bash
npm install
node index.js
```

Open [the calculator](http://127.0.0.1:3000/) in a browser. Press Ctrl+C in the terminal to stop the server.

## Implementation

### Step 1. Set up the project

I ran `npm init -y`, installed Express with `npm install express`, and initialised Git. I added `node_modules/` and `.env` to `.gitignore`. The package files let another developer install the dependencies.

![Project setup](screenshots/setup.png)

### Step 2. Start the Express server

I created the Express application in `index.js` and started it on port 3000. The first version of `GET /` returned a heading so I could check the connection in the browser.

![Express server and home page](screenshots/скрин2.png)

### Step 3. Connect the form

I changed `GET /` to serve `index.html` with `res.sendFile()`. The form sends a POST request to `/calculate-bmi`. The input names `weight` and `height` match the keys that Express reads from the request body.

![Weight and height inputs](screenshots/screen3.png)

### Step 4. Calculate BMI

I used `express.urlencoded({ extended: true })` to parse the form and `Number()` to convert the two strings. The formula is `weight / (height * height)`. For example, 70 kg and 1.75 m give 22.86. The server chooses the category before rounding the displayed value with `toFixed(2)`.

![BMI calculation](screenshots/screen4.png)

### Step 5. Validate the request

The browser requires both fields. The server also checks that each converted value is finite and greater than zero. If either check fails, the handler returns HTTP 400 with a link back to the form. The early return prevents the calculation from running.

![Invalid input response](screenshots/screen5.png)

### Step 6. Style the form

I served the public directory through `express.static()` and linked `/style.css` in the HTML. Flexbox centres the calculator. A maximum width of 420 px and a media query for narrow screens keep the form readable on smaller displays.

![Styled calculator](screenshots/design.png)

### Step 7. Display the category

The POST handler selects a category label and a CSS class. The result page displays both the number and the label, so users can read the result without relying on colour. The Calculate Again link returns to the form.

![Styled BMI result](screenshots/scr7.png)

## Step 8. Test cases

The table lists expected responses. The implementation uses continuous ranges with cutoffs at 18.5, 25 and 30 to cover the gaps in the assignment wording.

| Weight (kg) | Height (m) | Expected display | Expected category or message |
|---:|---:|---:|---|
| 50 | 1.75 | 16.33 | Underweight · blue |
| 70 | 1.75 | 22.86 | Normal weight · green |
| 85 | 1.75 | 27.76 | Overweight · yellow |
| 100 | 1.75 | 32.65 | Obese · red |
| 74 | 2 | 18.50 | Normal weight |
| 100 | 2 | 25.00 | Overweight |
| 120 | 2 | 30.00 | Obese |
| -70 | 1.75 | HTTP 400 | Invalid Input |
| 70 | 0 | HTTP 400 | Invalid Input |

### Additional test screenshots

![Test case 1](screenshots/wei.png)

![Test case 2](screenshots/wei2.png)

![Test case 3](screenshots/wei3.png)

## Reflection

I built the server first, then connected the form, added validation and styled the results. When the form appeared without styling, opening `/style.css` directly showed “Cannot GET /style.css”. Checking the static directory configuration and restarting Express helped me isolate the problem. I learned how to test a single route separately from the rest of the page.

## AI assistance

I used ChatGPT to explain Express routing and Git, suggest JavaScript, HTML and CSS, troubleshoot the stylesheet, plan test cases and draft this report.
