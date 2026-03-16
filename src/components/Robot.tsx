import { useEffect, useState } from "react";

interface RobotProps {
  message: string;
  isSpeaking: boolean;
}

const Robot = ({ message, isSpeaking }: RobotProps) => {
  const [eyeGlow, setEyeGlow] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setEyeGlow((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center animate-float">
      {/* Robot Head */}
      <div className="relative mb-4">
        <div className="w-32 h-32 bg-robot-body rounded-3xl shadow-glow relative overflow-hidden">
          {/* Eyes */}
          <div className="absolute top-8 left-6 w-6 h-6 bg-robot-glow rounded-full animate-glow" 
               style={{ opacity: eyeGlow ? 1 : 0.6 }} />
          <div className="absolute top-8 right-6 w-6 h-6 bg-robot-glow rounded-full animate-glow"
               style={{ opacity: eyeGlow ? 1 : 0.6 }} />
          
          {/* Mouth indicator (glows when speaking) */}
          <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-2 rounded-full transition-all duration-300 ${
            isSpeaking ? "bg-robot-glow shadow-glow-strong animate-pulse-glow" : "bg-muted"
          }`} />

          {/* Antenna */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-6 bg-robot-body">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-robot-glow rounded-full animate-pulse-glow" />
          </div>
        </div>
      </div>

      {/* Robot Body */}
      <div className="w-40 h-48 bg-robot-body rounded-3xl shadow-glow relative">
        {/* Chest Display */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-32 bg-card rounded-2xl border-2 border-robot-glow p-3 overflow-hidden">
          <div className="w-full h-full bg-gradient-tech rounded-lg flex items-center justify-center">
            <p className="text-xs text-foreground text-center leading-relaxed dir-rtl overflow-y-auto max-h-full px-2">
              {message}
            </p>
          </div>
        </div>

        {/* Body Lights */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          <div className="w-2 h-2 bg-robot-glow rounded-full animate-glow" />
          <div className="w-2 h-2 bg-robot-glow-light rounded-full animate-glow" style={{ animationDelay: "0.3s" }} />
          <div className="w-2 h-2 bg-robot-accent rounded-full animate-glow" style={{ animationDelay: "0.6s" }} />
        </div>

        {/* Shoulders */}
        <div className="absolute -left-6 top-4 w-8 h-8 bg-robot-body rounded-full border-2 border-robot-glow" />
        <div className="absolute -right-6 top-4 w-8 h-8 bg-robot-body rounded-full border-2 border-robot-glow" />
      </div>

      {/* Arms */}
      <div className="absolute top-[180px] left-[calc(50%-100px)] w-12 h-24 bg-robot-body rounded-full" />
      <div className="absolute top-[180px] right-[calc(50%-100px)] w-12 h-24 bg-robot-body rounded-full" />
    </div>
  );
};

export default Robot;
