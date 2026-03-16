import { useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import GameScreen from "@/components/GameScreen";

const Index = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [studentName, setStudentName] = useState("");

  const handleStart = (name: string) => {
    setStudentName(name);
    setGameStarted(true);
  };

  const handleRestart = () => {
    setGameStarted(false);
    setStudentName("");
  };

  return (
    <>
      {!gameStarted ? (
        <WelcomeScreen onStart={handleStart} />
      ) : (
        <GameScreen studentName={studentName} onRestart={handleRestart} />
      )}
    </>
  );
};

export default Index;
