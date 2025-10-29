import React, { useState } from "react";
import "./ContentRating.css";

type ContentRatingProps = {
  text?: string;
};

const ContentRating: React.FC<ContentRatingProps> = ({ text }) => {
  const [likes, setLikes] = useState<number>(0);
  const [dislikes, setDislikes] = useState<number>(0);

  return (
    <section className="cr-card" aria-labelledby="cr-title">
      <h2 id="cr-title" className="cr-heading">
        Article
      </h2>

      <div className="cr-paragraph-wrapper">
        <p className="cr-paragraph">
          {text ??
            "Add text here... Replace this placeholder with your own paragraph inside the ContentRating component."}
        </p>
      </div>

      {/* Buttons placed at the bottom */}
      <div className="cr-actions">
        <button
          className="cr-btn cr-like"
          onClick={() => setLikes((s) => s + 1)}
          aria-label={`Like (${likes})`}
        >
          Like <span className="cr-count">({likes})</span>
        </button>

        <button
          className="cr-btn cr-dislike"
          onClick={() => setDislikes((s) => s + 1)}
          aria-label={`Dislike (${dislikes})`}
        >
          Dislike <span className="cr-count">({dislikes})</span>
        </button>
      </div>
    </section>
  );
};

export default ContentRating;
