interface AnswerCardProps {
  icon: string;
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

const AnswerCard = ({ icon, text, onClick, disabled }: AnswerCardProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="group relative bg-gradient-card rounded-xl p-6 border-2 border-border hover:border-robot-glow transition-all duration-300 shadow-card hover:shadow-glow transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:border-border"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="text-5xl group-hover:animate-pulse-glow transition-all">
          {icon}
        </div>
        <p className="text-foreground text-center font-medium dir-rtl">
          {text}
        </p>
      </div>
      
      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-glow opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
    </button>
  );
};

export default AnswerCard;
