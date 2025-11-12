import './App.css';
import { useState, useEffect } from 'react';
import Timer from './components/Timer/Timer';

function App() {
  const [age, setAge] = useState(0);
  const [submittedAge, setSubmittedAge] = useState(3); // ברירת מחדל



  const onAgeChange = (e) => setAge(e.target.value);

  const onSubmitForm = (e) => {
    e.preventDefault();
    setSubmittedAge(Number(age));
  };

  return (
    <div className="App">
      <Timer number={submittedAge} />

      <form onSubmit={onSubmitForm} className="timer-form">
        <input
          type="number"
          placeholder="הכנס מספר שניות"
          value={age}
          onChange={onAgeChange}
          className="timer-input"
        />
        <button type="submit" className="timer-button">שלח והפעל</button>
      </form>
    </div>
  );
}

export default App;
