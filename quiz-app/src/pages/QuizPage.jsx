import { useState } from "react";
import { useNavigate } from "react-router-dom";
import questionsData from "../data/questions.json";
import "./QuizPage.css";

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleNext = () => {
    if (selected === null) return; // Prevent skipping

    const correct = questionsData[currentQ].correct;
    setAnswers([
      ...answers,
      { question: questionsData[currentQ].question, selected, correct }
    ]);

    if (selected === correct) {
      setScore(score + 1);
    }

    setSelected(null);

    if (currentQ + 1 < questionsData.length) {
      setCurrentQ(currentQ + 1);
    } else {
      navigate("/results", {
        state: { score: score + (selected === correct ? 1 : 0), answers }
      });
    }
  };

  return (
    <div className="quiz-container">
      <h2>
        Question {currentQ + 1} of {questionsData.length}
      </h2>
      <p className="question">{questionsData[currentQ].question}</p>

      <div className="options">
        {questionsData[currentQ].options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => setSelected(option)}
            className={`option-btn ${
              selected === option ? "selected" : ""
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <button onClick={handleNext} className="next-btn">
        {currentQ + 1 === questionsData.length ? "Finish" : "Next"}
      </button>
    </div>
  );
}
