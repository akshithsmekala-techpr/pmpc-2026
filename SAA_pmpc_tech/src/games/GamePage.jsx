import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function GamePage({ setStage }) {

  const navigate = useNavigate();

  // ⏱️ TIMER
  const [timeLeft, setTimeLeft] = useState(30);

  // 🏆 SCORE
  const [score, setScore] = useState(0);

  // ➕ QUESTION
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);

  // 📝 ANSWER
  const [answer, setAnswer] = useState("");

  // 🛑 GAME END
  const [gameEnded, setGameEnded] = useState(false);

  // 🎲 GENERATE RANDOM QUESTION
  function generateQuestion() {

    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;

    setNum1(a);
    setNum2(b);
  }

  // 🚀 START GAME
  useEffect(() => {
    generateQuestion();
  }, []);

  // ⏱️ TIMER SYSTEM
  useEffect(() => {

    if (gameEnded) return;

    if (timeLeft <= 0) {

      setGameEnded(true);

      setTimeout(() => {

        // 🎉 WIN
        if (score >= 8) {

          alert(`🎉 YOU WIN! Score: ${score}`);

          // 🔓 unlock click-to-win
          setStage(1);

        } else {

          // 💀 LOSE
          alert(`💀 You need at least 8 points!`);

        }

        navigate("/");

      }, 300);

      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [timeLeft, gameEnded, score]);

  // ✅ CHECK ANSWER
  function checkAnswer(e) {

    e.preventDefault();

    const correctAnswer = num1 + num2;

    // 🎉 CORRECT
    if (parseInt(answer) === correctAnswer) {

      setScore(prev => prev + 1);

      generateQuestion();
    }

    // 🧹 CLEAR INPUT
    setAnswer("");
  }

  return (

    <div
      style={{
        textAlign: "center",
        marginTop: "100px"
      }}
    >

      <h1>⚡ Speed Math Game</h1>

      {/* ⏱️ TIMER */}
      <h2>⏱️ Time Left: {timeLeft}s</h2>

      {/* 🏆 SCORE */}
      <h2>🏆 Score: {score}</h2>

      {/* ➕ QUESTION */}
      <h1>
        {num1} + {num2}
      </h1>

      {/* 📝 ANSWER FORM */}
      <form onSubmit={checkAnswer}>

        <input
          type="number"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="answer..."
          autoFocus
          style={{
            padding: "10px",
            fontSize: "20px",
            width: "150px",
            textAlign: "center",
            borderRadius: "10px"
          }}
        />

        <br />
        <br />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            cursor: "pointer",
            borderRadius: "10px"
          }}
        >
          Submit
        </button>

      </form>

    </div>
  );
}

export default GamePage;