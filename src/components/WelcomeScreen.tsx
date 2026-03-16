import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface WelcomeScreenProps {
  onStart: (name: string) => void;
}

const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-tech p-6">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-full bg-card shadow-glow-strong mb-6 animate-pulse-glow">
            <div className="text-6xl">🤖</div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4 bg-gradient-glow bg-clip-text text-transparent">
            المستشار الذكي
          </h1>
          <p className="text-muted-foreground text-lg">
            اكتشف تخصصك الهندسي المثالي معي!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-foreground font-medium block text-right">
              أدخل اسمك
            </label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اسم الطالب"
              className="text-right bg-card border-border text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary transition-all"
              dir="rtl"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-glow text-primary-foreground hover:shadow-glow-strong transition-all duration-300 font-bold text-lg h-12"
            disabled={!name.trim()}
          >
            ابدأ الرحلة
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground text-sm">
            سأساعدك في اكتشاف شغفك في عالم الهندسة
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
