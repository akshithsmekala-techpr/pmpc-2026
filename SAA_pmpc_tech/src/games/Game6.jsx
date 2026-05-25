import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Game6({ setStage }) {

  const navigate = useNavigate();

  // 🪙 COINS
  const [coinsCollected, setCoinsCollected] = useState(0);

  // 🛒 UPGRADES
  const [upgrades, setUpgrades] = useState(0);

  // 🪙 UPGRADE COST
  const [upgradeCost, setUpgradeCost] = useState(100);

  // ⏱️ TIMER (3 MIN 30 SEC)
  const [timeLeft, setTimeLeft] = useState(210);

  // 🔥 PANIC MODE
  const [panic, setPanic] = useState(false);

  // 🏁 FINISHED
  const [finished, setFinished] = useState(false);

  // ⏱️ AUTO TIMER
  useEffect(() => {

    if (finished) return;

    if (timeLeft <= 0) {
      finishLevel();
      return;
    }

    // 🔥 LAST 30 SEC
    if (timeLeft <= 45) {
      setPanic(true);
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [timeLeft, finished]);

  // 🪙 GD STYLE COINS
  const coin1 = coinsCollected >= 9000;
  const coin2 = upgrades >= 10;
  const coin3 = timeLeft > 30;

  const totalCoins =
    (coin1 ? 1 : 0) +
    (coin2 ? 1 : 0) +
    (coin3 ? 1 : 0);

  // ⚡ CPC SYSTEM
  const coinsPerClick =
    upgrades === 0
      ? 1
      : Math.pow(2, upgrades);

  // 🪙 COLLECT COINS
  function collectCoin() {

    if (coinsCollected < 10000) {

      setCoinsCollected(prev =>
        Math.min(prev + coinsPerClick, 10000)
      );
    }
  }

  // 🛒 BUY UPGRADE USING COINS
  function buyUpgrade() {

    // ❌ NOT ENOUGH COINS
    if (coinsCollected < upgradeCost) {
      alert("💀 Not enough coins!");
      return;
    }

    // ❌ MAX UPGRADES
    if (upgrades >= 15) {
      alert("⚡ Max upgrades reached!");
      return;
    }

    // ✅ BUY
    setUpgrades(prev => prev + 1);

    // 💸 REMOVE COINS
    setCoinsCollected(prev => prev - upgradeCost);

    // 📈 NEXT COST
    setUpgradeCost(prev => prev + 75);
  }

  // 🏁 FINISH LEVEL
  function finishLevel() {

    if (finished) return;

    setFinished(true);

    const c1 = coinsCollected >= 9000;
    const c2 = upgrades >= 10;
    const c3 = timeLeft > 0;

    const total =
      (c1 ? 1 : 0) +
      (c2 ? 1 : 0) +
      (c3 ? 1 : 0);

    setTimeout(() => {

      if (total >= 2) {

        alert(`🎉 YOU SURVIVED (${total}/3 coins)`);

        setStage(6);

        navigate("/");

      } else {

        alert(`💀 YOU FAILED (${total}/3 coins)`);

        navigate("/game/6");
      }

    }, 300);
  }

  return (

    <div
      className={panic ? "panic-screen" : ""}
      style={{
        textAlign: "center",
        marginTop: "50px"
      }}
    >

      <h1>⚠ Coin Factory ⚠</h1>

      {/* ⏱️ TIMER */}
      <h2 className={panic ? "panic-text" : ""}>
        Time Left:
        {" "}
        {Math.floor(timeLeft / 60)}:
        {String(timeLeft % 60).padStart(2, "0")}
      </h2>

      {/* 🪙 COINS */}
      <h2>🪙 Coins: {coinsCollected}/10000</h2>

      {/* ⚡ CPC */}
      <h3>
        ⚡ Coins Per Click:
        {" "}
        {coinsPerClick}
      </h3>

      {/* 🛒 NEXT UPGRADE */}
      <h3>
        🛒 Next Upgrade:
        {" "}
        {upgradeCost}
        {" "}
        coins
      </h3>

      {/* 📊 STATS */}
      <h3>Upgrades: {upgrades}/15</h3>

      {/* 🎮 BUTTONS */}
      <button
        className={panic ? "panic-btn" : ""}
        onClick={collectCoin}
      >
        Collect Coins
      </button>

      <button
        className={panic ? "panic-btn" : ""}
        onClick={buyUpgrade}
      >
        Buy Upgrade
      </button>

      <br />
      <br />

      {/* 🏁 FINISH */}
      <button
        className="finish-btn"
        onClick={finishLevel}
      >
        FINISH NOW
      </button>

      {/* 🪙 RESULTS */}
      <h2>Coins Earned:</h2>

      <p>
        {coin1 ? "🟡" : "⚪"}
        {" "}
        Coin 1 (9000/10000 coins)
      </p>

      <p>
        {coin2 ? "🟡" : "⚪"}
        {" "}
        Coin 2 (10 upgrades)
      </p>

      <p>
        {coin3 ? "🟡" : "⚪"}
        {" "}
        Coin 3 (finish before 3:00)
      </p>

      <h2>Total: {totalCoins}/3</h2>

      <button onClick={() => navigate("/")}>
        Back
      </button>

    </div>
  );
}

export default Game6;