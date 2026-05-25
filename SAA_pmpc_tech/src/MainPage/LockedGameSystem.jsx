import { useState } from "react";

export function useLockedGameSystem(user) {

  const [stage, setStage] = useState(0);

  const colors = ["Red","Orange","Yellow","Green","Blue","Purple"];

  function saveProgress(newStage) {
    setStage(newStage);

    if (user) {
      console.log("Saving for user:", user.uid, newStage);
      // later we connect this to Firebase database
    }
  }

  function handleGameClick(index) {

    if (index > stage) {
      alert("🔒 Beat the previous stage first.");
      return;
    }

    if (index === 5) {
      alert("You won the 'Purple' stage! Click the button to win the game.");
      saveProgress(stage + 1);
      return;
    }

    alert(`You won the '${colors[index]}' stage! You unlocked the next stage`);
    saveProgress(stage + 1);
  }

  function clickToWin() {
    if (stage < 6) {
      alert("🔒 Beat all stages first.");
      return;
    }

    alert("🎉 YOU WIN THE GAME!");
  }

  return { handleGameClick, clickToWin, stage };
}