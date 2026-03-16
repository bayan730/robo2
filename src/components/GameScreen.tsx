import { useState, useEffect } from "react";
import Robot from "./Robot";
import AnswerCard from "./AnswerCard";
import ResultScreen from "./ResultScreen";

interface Answer {
  text: string;
  icon: string;
  score: {
    software: number;
    mechanics: number;
    energy: number;
    communications: number;
    mechatronics: number;
  };
}

interface Question {
  question: string;
  answers: Answer[];
}

interface GameScreenProps {
  studentName: string;
  onRestart: () => void;
}

const GameScreen = ({ studentName, onRestart }: GameScreenProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({
    software: 0,
    mechanics: 0,
    energy: 0,
    communications: 0,
    mechatronics: 0,
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [displayMessage, setDisplayMessage] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);

  const questions: Question[] = [
    {
      question: "ما الذي تفضل القيام به في وقت فراغك؟",
      answers: [
        {
          text: "البرمجة وإنشاء التطبيقات",
          icon: "💻",
          score: { software: 3, mechanics: 0, energy: 0, communications: 1, mechatronics: 1 },
        },
        {
          text: "تصميم وبناء الأشياء",
          icon: "🔧",
          score: { software: 0, mechanics: 3, energy: 1, communications: 0, mechatronics: 2 },
        },
        {
          text: "تجارب الطاقة والكهرباء",
          icon: "⚡",
          score: { software: 0, mechanics: 1, energy: 3, communications: 1, mechatronics: 1 },
        },
        {
          text: "العمل على الشبكات والاتصالات",
          icon: "📡",
          score: { software: 1, mechanics: 0, energy: 1, communications: 3, mechatronics: 1 },
        },
        {
          text: "دمج الإلكترونيات مع الميكانيكا",
          icon: "🤖",
          score: { software: 1, mechanics: 2, energy: 1, communications: 1, mechatronics: 3 },
        },
      ],
    },
    {
      question: "أي نوع من المشاريع يثير اهتمامك أكثر؟",
      answers: [
        {
          text: "تطوير مواقع وتطبيقات الويب",
          icon: "🌐",
          score: { software: 3, mechanics: 0, energy: 0, communications: 2, mechatronics: 0 },
        },
        {
          text: "تصميم الآلات والمحركات",
          icon: "⚙️",
          score: { software: 0, mechanics: 3, energy: 1, communications: 0, mechatronics: 2 },
        },
        {
          text: "أنظمة الطاقة المتجددة",
          icon: "☀️",
          score: { software: 0, mechanics: 1, energy: 3, communications: 0, mechatronics: 1 },
        },
        {
          text: "شبكات الاتصالات والإنترنت",
          icon: "📶",
          score: { software: 1, mechanics: 0, energy: 0, communications: 3, mechatronics: 1 },
        },
        {
          text: "الروبوتات الذكية",
          icon: "🦾",
          score: { software: 2, mechanics: 2, energy: 1, communications: 1, mechatronics: 3 },
        },
      ],
    },
    {
      question: "ما هي المهارة التي تشعر أنك الأفضل فيها؟",
      answers: [
        {
          text: "حل المشكلات المنطقية والخوارزميات",
          icon: "🧩",
          score: { software: 3, mechanics: 1, energy: 0, communications: 1, mechatronics: 2 },
        },
        {
          text: "التفكير الهندسي والتصميم",
          icon: "📐",
          score: { software: 0, mechanics: 3, energy: 1, communications: 0, mechatronics: 2 },
        },
        {
          text: "الفيزياء والرياضيات التطبيقية",
          icon: "🔬",
          score: { software: 0, mechanics: 1, energy: 3, communications: 1, mechatronics: 1 },
        },
        {
          text: "فهم الأنظمة المعقدة والشبكات",
          icon: "🌐",
          score: { software: 1, mechanics: 0, energy: 1, communications: 3, mechatronics: 1 },
        },
        {
          text: "دمج التكنولوجيا المختلفة معاً",
          icon: "🔗",
          score: { software: 1, mechanics: 2, energy: 1, communications: 1, mechatronics: 3 },
        },
      ],
    },
  ];

  const majors = {
    software: {
      name: "هندسة البرمجيات",
      icon: "💻",
      description:
        "أنت مبدع في عالم البرمجة! تخصص هندسة البرمجيات مثالي لك حيث ستتعلم تطوير التطبيقات والمواقع والأنظمة الذكية. ستكون قادراً على تحويل أفكارك إلى حلول تقنية مبتكرة!",
    },
    mechanics: {
      name: "هندسة الميكانيكا",
      icon: "⚙️",
      description:
        "لديك موهبة في التصميم والبناء! هندسة الميكانيكا ستمكنك من تصميم الآلات والمحركات والأنظمة الميكانيكية. ستكون المهندس الذي يبني مستقبل الصناعة!",
    },
    energy: {
      name: "هندسة الطاقة",
      icon: "⚡",
      description:
        "أنت شغوف بالطاقة والكهرباء! تخصص هندسة الطاقة سيفتح لك أبواب العمل في مجال الطاقة المتجددة والأنظمة الكهربائية. ستكون جزءاً من حل أزمة الطاقة العالمية!",
    },
    communications: {
      name: "هندسة الاتصالات",
      icon: "📡",
      description:
        "أنت تفهم عالم الشبكات والاتصالات! هندسة الاتصالات ستجعلك خبيراً في أنظمة الاتصالات والإنترنت والشبكات اللاسلكية. ستكون حلقة الوصل في عالم التكنولوجيا!",
    },
    mechatronics: {
      name: "الميكاترونكس",
      icon: "🤖",
      description:
        "أنت تحب دمج التكنولوجيا المختلفة! الميكاترونكس يجمع بين الميكانيكا والإلكترونيات والبرمجة. ستتمكن من بناء الروبوتات والأنظمة الذكية المتطورة!",
    },
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ar-SA";
      utterance.rate = 0.9;
      utterance.pitch = 1.1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (!hasGreeted) {
      const greeting = `مرحباً بك يا ${studentName}! أنا روبوتك المستشار الذكي، لنكتشف معاً ما يثير شغفك في عالم الهندسة!`;
      setDisplayMessage(greeting);
      speak(greeting);
      setHasGreeted(true);

      setTimeout(() => {
        setDisplayMessage(questions[0].question);
        speak(questions[0].question);
      }, 5000);
    }
  }, [hasGreeted, studentName]);

  const handleAnswer = (answer: Answer) => {
    const newScores = { ...scores };
    Object.keys(answer.score).forEach((key) => {
      newScores[key as keyof typeof scores] += answer.score[key as keyof typeof answer.score];
    });
    setScores(newScores);

    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => {
        const nextQuestion = questions[currentQuestionIndex + 1].question;
        setDisplayMessage(nextQuestion);
        speak(nextQuestion);
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }, 500);
    } else {
      setTimeout(() => {
        setShowResult(true);
      }, 500);
    }
  };

  const getRecommendedMajor = () => {
    const maxScore = Math.max(...Object.values(scores));
    const recommendedKey = Object.keys(scores).find(
      (key) => scores[key as keyof typeof scores] === maxScore
    ) as keyof typeof majors;
    return majors[recommendedKey];
  };

  if (showResult) {
    const major = getRecommendedMajor();
    return <ResultScreen major={major} onRestart={onRestart} speak={speak} />;
  }

  return (
    <div className="min-h-screen bg-gradient-tech p-6">
      <div className="max-w-6xl mx-auto">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted-foreground text-sm">
              السؤال {currentQuestionIndex + 1} من {questions.length}
            </span>
            <span className="text-primary font-bold">{studentName}</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className="bg-gradient-glow h-2 rounded-full transition-all duration-500"
              style={{
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Robot */}
        <div className="flex justify-center mb-12">
          <Robot message={displayMessage} isSpeaking={isSpeaking} />
        </div>

        {/* Answer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {questions[currentQuestionIndex].answers.map((answer, index) => (
            <AnswerCard
              key={index}
              icon={answer.icon}
              text={answer.text}
              onClick={() => handleAnswer(answer)}
              disabled={isSpeaking}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GameScreen;
