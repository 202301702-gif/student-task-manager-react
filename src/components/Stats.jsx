import React from "react";
function Stats({ total, completed }) {

  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="stats">

      <div className="stat">
        <strong>{total}</strong>
        <span>Total</span>
      </div>

      <div className="stat">
        <strong>{completed}</strong>
        <span>Done</span>
      </div>

      <div className="stat">
        <strong>{percentage}%</strong>
        <span>Progress</span>
      </div>

    </div>
  );
}

export default Stats;