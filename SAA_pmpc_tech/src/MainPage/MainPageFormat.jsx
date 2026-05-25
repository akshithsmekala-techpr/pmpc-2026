import { useNavigate } from "react-router-dom";

function MainPageFormat({ stage }) {

  const navigate = useNavigate();

  function clickToWin() {

    alert("u think this is the end?");
    alert("u think u can win just like that?");
    alert("not yet 😈");
    alert("something new has appeared...");

    // 🚪 unlock Coin Factory
    navigate("/game/6");
  }

  return (

    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Select a Game</h1>

      {/* 🎮 GAME 1 */}
      <button
        onClick={() => navigate("/game/1")}
        style={{
          padding: "15px 25px",
          fontSize: "20px",
          borderRadius: "10px",
          cursor: "pointer"
        }}
      >
        ⚡ Speed Game
      </button>

      {/* 😈 AFTER GAME 1 */}
      {stage >= 1 && (

        <div style={{ marginTop: "40px" }}>

          <button
            onClick={clickToWin}
            style={{
              padding: "12px 25px",
              background: "black",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Click to Win
          </button>

        </div>
      )}

    </div>
  );
}

export default MainPageFormat;