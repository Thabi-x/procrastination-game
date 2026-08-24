import { useState } from "react";

function ActivityForm({ onAddActivity }) {

  const [activity, setActivity] = useState("");

  function calculateXP(text) {

    const activity = text.toLowerCase();

    if (activity.includes("study")) {
      return 20;
    }

    if (activity.includes("coding")) {
      return 30;
    }

    if (activity.includes("exercise")) {
      return 15;
    }

    if (activity.includes("instagram")) {
      return -10;
    }

    if (activity.includes("youtube")) {
      return -5;
    }

    if (activity.includes("movie")) {
      return -5;
    }

    return 5;
  }

  function handleSubmit(e) {

    e.preventDefault();

    if (activity.trim() === "") {
      alert("Please enter what you did today!");
      return;
    }

    const xp = calculateXP(activity);

    onAddActivity(activity, xp);

    setActivity("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="What did you do today?"
        value={activity}
        onChange={(e) => setActivity(e.target.value)}
      />

      <button type="submit">
        Add Activity
      </button>

    </form>
  );
}

export default ActivityForm;