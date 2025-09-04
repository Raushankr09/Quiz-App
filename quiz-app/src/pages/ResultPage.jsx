import { useLocation, useNavigate } from "react-router-dom";
import "./ResultPage.css";

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, answers } = location.state || { score: 0, answers: [] };

  return (
    <div className="result-container">
      <h2>Your Score: {score} / {answers.length}</h2>

      <div className="answers-list">
        {answers.map((ans, idx) => (
          <div key={idx} className="answer-card">
            <p><strong>Q:</strong> {ans.question}</p>
            <p>
              <strong>Your Answer:</strong>{" "}
              <span className={ans.selected === ans.correct ? "correct" : "wrong"}>
                {ans.selected}
              </span>
            </p>
            {ans.selected !== ans.correct && (
              <p><strong>Correct:</strong> <span className="correct">{ans.correct}</span></p>
            )}
          </div>
        ))}
      </div>

      <button onClick={() => navigate("/")} className="restart-btn">
        Restart Quiz
      </button>
    </div>
  );
}
