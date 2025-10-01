const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let meals = [];

app.get('/meals', (req, res) => {
  res.json(meals);
});

app.post('/meals', (req, res) => {
  const { meal } = req.body;
  if (meal) {
    meals.push(meal);
    res.status(201).json({ success: true });
  } else {
    res.status(400).json({ error: 'Meal is required' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
