import React from "react";
import "./Stars.css";

function Stars({ rating }) {
  const stars = [];

  // цикл от 1 до 5 — добавляем звезды
  for (let i = 1; i <= 5; i++) {
    // если рейтинг >= i — активная звезда
    stars.push(
      <span
        key={i}
        className={`fa fa-star ${i <= Math.round(rating) ? "active" : ""}`} >
      </span>
    );
  }

  return <div className="stars">{stars}</div>;
}

export default Stars;