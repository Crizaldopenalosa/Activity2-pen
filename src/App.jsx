import React, { useState } from "react";
import "./App.css";

function WorkoutForm({ onClear, onUpdate }) {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

  const handleExerciseChange = (e) => setExercise(e.target.value);
  const handleDurationChange = (e) => {
    setDuration(e.target.value);
    onUpdate(e.target.value, caloriesPerMinute);
  };
  const handleCaloriesChange = (e) => {
    setCaloriesPerMinute(e.target.value);
    onUpdate(duration, e.target.value);
  };

  const handleClear = () => {
    setExercise("");
    setDuration("");
    setCaloriesPerMinute("");
    onClear();
  };

  return (
    <div className="form-container">
      <h2>Workout Form</h2>
      <label>
        Exercise Name:
        <input type="text" value={exercise} onChange={handleExerciseChange} />
      </label>
      <label>
        Duration (minutes):
        <input type="number" value={duration} onChange={handleDurationChange} />
      </label>
      <label>
        Calories Per Minute:
        <input type="number" value={caloriesPerMinute} onChange={handleCaloriesChange} />
      </label>
      <button onClick={handleClear}>Clear Log</button>
    </div>
  );
}


function BurnSummary({ duration, caloriesPerMinute }) {
  const totalBurn = duration && caloriesPerMinute
    ? duration * caloriesPerMinute
    : 0;

  return (
    <div className="form-container summary-container">
      <h2>Burn Summary</h2>
      <label>
        Duration:
        <span className="value"> {duration || 0} minutes</span>
      </label>
      <label>
        Calories Per Minute:
        <span className="value"> {caloriesPerMinute || 0}</span>
      </label>
      <label>
        <strong>Total Calories Burned:
          <span className="value"> {totalBurn}</span>
        </strong>
      </label>
    </div>
  );
}


function App() {
  const [duration, setDuration] = useState("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

  const handleUpdate = (newDuration, newCalories) => {
    setDuration(newDuration);
    setCaloriesPerMinute(newCalories);
  };

  const handleClear = () => {
    setDuration("");
    setCaloriesPerMinute("");
  };

  return (
    <div className="app">
      <WorkoutForm onClear={handleClear} onUpdate={handleUpdate} />
      <BurnSummary duration={duration} caloriesPerMinute={caloriesPerMinute} />
    </div>
  );
}

export default App;
