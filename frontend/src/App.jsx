import { useState } from "react";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import Score from "./components/Score";
import Monster from "./components/Monster";
import "./App.css";

function App() {
  const [xp, setXp] = useState(0);
  const [activities, setActivities] = useState([]);

  function addActivity(activity, earnedXP) {
    const newActivity = {
      id: Date.now(),
      text: activity,
      xp: earnedXP
    };

    setActivities([...activities, newActivity]);
    setXp(xp + earnedXP);
  }

  const level = Math.floor(xp / 100) + 1;

  return (
    <div className="app">

      <h1>🎮 PROCRASTINATION GAME</h1>

      <Score xp={xp} level={level} />

      <Monster xp={xp} />

      <ActivityForm onAddActivity={addActivity} />

      <ActivityList activities={activities} />

    </div>
  );
}

export default App;