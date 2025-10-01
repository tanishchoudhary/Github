import React, { useState } from 'react';

function App() {
  const [meals, setMeals] = useState([]);
  const [meal, setMeal] = useState('');

  const addMeal = () => {
    if (meal) {
      setMeals([...meals, meal]);
      setMeal('');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Meal Planner</h1>
      <input
        type="text"
        value={meal}
        onChange={e => setMeal(e.target.value)}
        placeholder="Add a meal"
      />
      <button onClick={addMeal}>Add Meal</button>
      <ul>
        {meals.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
