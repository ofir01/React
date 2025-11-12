import './App.css';
import Post from './components/Post/Post';
import { useState } from "react";




function App() {

  const [search, setSearch] = useState("");
  const [inputValue, setInputValue] = useState(""); // מה שהמשתמש מקליד

  // כאשר המשתמש מקליד בשדה
  function handleChange(e) {
    setSearch(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault(); // כדי למנוע ריענון דף
    setInputValue(search);
  }

  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <div>
          <input type="text" placeholder="חיפוש פוסטים..." name='input' value={search} onChange={handleChange} />
        </div>
        <button className='submit' type="submit">חפש</button>
      </form>
      <Post query={inputValue} />
    </div>
  );
}

export default App;
