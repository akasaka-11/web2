const express = require("express");
const path = require("path");

function renderPage(result = "") {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main>
    <h1>BMI Calculator</h1>

    <form action="/calculate-bmi" method="POST">
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" min="0.01" step="any" placeholder="70" required>

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" min="0.01" step="any" placeholder="1.75" required>

      <button type="submit">Calculate</button>
    </form>

    ${result}
  </main>
</body>
</html>`;
}

function renderError(message) {
  return renderPage(`<p class="result obese" role="alert">${message}</p>`);
}

function renderResult(bmi, category) {
  return renderPage(`<p class="result ${category.className}" role="status">
      BMI <strong>${bmi.toFixed(2)}</strong><br>${category.name}
    </p>`);
}

// Returns an error message, or null if the values are valid.
function validate(rawWeight, rawHeight) {
  if (!rawWeight || !rawHeight) {
    return "Please enter both weight and height.";
  }

  const weight = Number(rawWeight);
  const height = Number(rawHeight);

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return "Weight and height must be numbers greater than zero.";
  }

  if (height > 3) {
    return "Enter height in meters, for example 1.75.";
  }

  if (!Number.isFinite(weight / (height * height))) {
    return "These values are out of range.";
  }

  return null;
}

function calculateBMI(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: "Underweight", className: "underweight" };
  if (bmi < 25) return { name: "Normal weight", className: "normal" };
  if (bmi < 30) return { name: "Overweight", className: "overweight" };
  return { name: "Obese", className: "obese" };
}

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.send(renderPage());
});

app.post("/calculate-bmi", (req, res) => {
  const { weight, height } = req.body || {};

  const error = validate(weight, height);
  if (error) {
    return res.status(400).send(renderError(error));
  }

  const bmi = calculateBMI(Number(weight), Number(height));
  res.send(renderResult(bmi, getCategory(bmi)));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});