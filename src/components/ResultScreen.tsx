import { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface Major {
  name: string;
  icon: string;
  description: string;
}

interface ResultScreenProps {
  major: Major;
  onRestart: () => void;
  speak: (text: string) => void;
}

const ResultScreen = ({ major, onRestart, speak }: ResultScreenProps) => {
  useEffect(() => {
    const message = `تهانينا! التخصص المثالي لك هو ${major.name}. ${major.description}`;
    speak(message);
  }, [major, speak]);

  return (
    <div className="min-h-screen bg-gradient-tech flex items-center justify-center p-6">
      <div className="max-w-2xl w-full animate-slide-up">
        <div className="bg-gradient-card rounded-3xl p-8 border-2 border-robot-glow shadow-glow-strong">
          <div className="text-center mb-8">
            <div className="inline-block p-6 rounded-full bg-card shadow-glow mb-6 animate-pulse-glow">
              <div className="text-7xl">{major.icon}</div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              🎉 تهانينا! 🎉
            </h1>
            <h2 className="text-2xl font-bold bg-gradient-glow bg-clip-text text-transparent mb-6">
              {major.name}
            </h2>
          </div>

          <div className="bg-card rounded-2xl p-6 mb-8 border border-border">
            <p className="text-foreground leading-relaxed text-lg dir-rtl text-center">
              {major.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={onRestart}
              className="flex-1 bg-gradient-glow text-primary-foreground hover:shadow-glow-strong transition-all duration-300 font-bold text-lg h-12"
            >
              ابدأ من جديد
            </Button>
            <Button
              onClick={() => window.location.reload()}
              variant="outline"
              className="flex-1 border-robot-glow text-foreground hover:bg-robot-glow hover:text-primary-foreground transition-all duration-300 font-bold text-lg h-12"
            >
              اكتشف تخصصاً آخر
            </Button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm">
              تذكر: هذه مجرد توصية! يمكنك استكشاف جميع التخصصات
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
