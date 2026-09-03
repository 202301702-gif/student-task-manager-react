import React from "react";
import styles from "../styles/Stats.module.css";

function Stats({ total, completed, pending }) {
  return (
    <div className="row g-3 mb-4">

      <div className="col-md-4">
        <div className={`${styles.card} ${styles.total}`}>
          <h3>{total}</h3>
          <p>Total Tasks</p>
        </div>
      </div>

      <div className="col-md-4">
        <div className={`${styles.card} ${styles.completed}`}>
          <h3>{completed}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div className="col-md-4">
        <div className={`${styles.card} ${styles.pending}`}>
          <h3>{pending}</h3>
          <p>Pending</p>
        </div>
      </div>

    </div>
  );
}

export default Stats;