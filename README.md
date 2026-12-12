Assignment 1: BMI Calculator with Node.js

Name: Amir Kadylbek
Group: SE-2509

Objective

Learn Express routing and HTTP request handling by building a BMI calculator with server-side validation.

How to run
npm install
npm start

Open http://localhost:3000

Steps
Step 1: Project setup

Created the project with npm init -y and installed Express with npm install express.

Project setup

Step 2: Express server

The server listens on port 3000. express.urlencoded parses the form data, express.static serves public/style.css.

Server running

Step 3: Form (GET /)

The main page shows a form for weight and height.

Form

Step 4: Calculation (POST /calculate-bmi)

BMI = weight / height². The result and category are shown on the page.

BMI	                Category	   Color
below 18.5	        Underweight	   blue
18.5 to below 25    Normal weight  green
25 to below 30	    Overweight	   yellow
30 and above	    Obese	       red

Underweight Normal Overweight Obese

Step 5: Server-side validation

Both values must be present, finite and greater than 0. Height above 3 m is rejected, because it usually means centimeters were entered. Invalid input returns status 400.

Validation error

Summary

I built an Express server with two routes, split the logic into functions, added validation on the server and color-coded results.

Reflection

Browser checks such as required and min can be bypassed, so the server must validate input too. Splitting the code into functions made it easier to read and change.