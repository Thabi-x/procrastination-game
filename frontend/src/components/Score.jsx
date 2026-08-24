function Score({ xp, level }) {

  return (
    <div className="score">

      <h2>⭐ XP: {xp}</h2>

      <h2>🏆 Level: {level}</h2>

    </div>
  );
}

export default Score;