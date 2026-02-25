import './App.css'
import {useContext} from "react";
import {MoodContext} from "./context/MoodContext";
import MoodSelector from "./components/MoodSelector";
import Dashboard from "./pages/Dashboard";

function App() {
  const {selectedMood, moodThemes}= useContext(MoodContext);
  return (
 
      <Dashboard />


  );
}

export default App
