function Monster({ xp }) {

  const monsterHP = Math.max(0, 100 - xp);

  return (
    <div className="monster">

      <h2>👹 Procrastination Monster</h2>

      <p>
        HP: {monsterHP}/100
      </p>

      <progress
        value={monsterHP}
        max="100"
      />

      {monsterHP === 0 && (
        <h3>🎉 YOU DEFEATED PROCRASTINATION!</h3>
      )}

    </div>
  );
}

export default Monster;