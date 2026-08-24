function ActivityList({ activities }) {

  return (
    <div className="activity-list">

      <h2>📋 Today's Activities</h2>

      {activities.length === 0 ? (
        <p>No activities yet.</p>
      ) : (

        <ul>

          {activities.map((item) => (

            <li key={item.id}>

              {item.text}

              {" → "}

              <strong>
                {item.xp > 0 ? "+" : ""}
                {item.xp} XP
              </strong>

            </li>

          ))}

        </ul>

      )}

    </div>
  );
}

export default ActivityList;