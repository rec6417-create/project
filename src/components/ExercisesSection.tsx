import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { exercises } from "@/data/exercisesData";

interface ExercisesSectionProps {
  onProgress: (progress: number) => void;
}

const ExercisesSection = ({ onProgress }: ExercisesSectionProps) => {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState<boolean[]>(new Array(exercises.length).fill(false));
  const { toast } = useToast();

  const handleAnswer = (optionIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(optionIndex);
  };

  const checkAnswer = () => {
    if (selectedAnswer === null) return;
    
    setShowResult(true);
    const isCorrect = selectedAnswer === exercises[currentExercise].correct;
    
    if (isCorrect && !completed[currentExercise]) {
      const newScore = score + 1;
      setScore(newScore);
      const newCompleted = [...completed];
      newCompleted[currentExercise] = true;
      setCompleted(newCompleted);
      onProgress(Math.round((newScore / exercises.length) * 100));
      
      toast({
        title: "Correct! სწორია!",
        description: "Well done! კარგად გააკეთე!",
      });
    } else if (!isCorrect) {
      toast({
        title: "Incorrect არასწორია",
        description: "Try again! ცადე ისევ!",
        variant: "destructive",
      });
    }
  };

  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const previousExercise = () => {
    if (currentExercise > 0) {
      setCurrentExercise(currentExercise - 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const resetExercises = () => {
    setCurrentExercise(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setCompleted(new Array(exercises.length).fill(false));
    onProgress(0);
    toast({
      title: "Reset Complete",
      description: "All exercises have been reset",
    });
  };

  const exercise = exercises[currentExercise];
  const isCorrect = selectedAnswer === exercise.correct;

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold">Interactive Exercises</h2>
        <p className="text-muted-foreground">ინტერაქტიული სავარჯიშოები პრაქტიკისთვის</p>
      </div>

      <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="flex items-center justify-between mb-4">
          <Badge variant="outline" className="text-base">
            Question {currentExercise + 1} / {exercises.length}
          </Badge>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="text-base bg-success">
              Score: {score} / {exercises.length}
            </Badge>
            <Button size="sm" variant="ghost" onClick={resetExercises}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">{exercise.question}</h3>
            <p className="text-lg text-muted-foreground">{exercise.questionGeo}</p>
          </div>

          <div className="grid gap-3">
            {exercise.options.map((option, idx) => (
              <Card
                key={idx}
                className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedAnswer === idx
                    ? showResult
                      ? idx === exercise.correct
                        ? "border-2 border-success bg-success/10"
                        : "border-2 border-destructive bg-destructive/10"
                      : "border-2 border-primary bg-primary/5"
                    : ""
                } ${showResult && idx === exercise.correct ? "border-2 border-success bg-success/10" : ""}`}
                onClick={() => handleAnswer(idx)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">{option}</span>
                  {showResult && idx === exercise.correct && (
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  )}
                  {showResult && selectedAnswer === idx && idx !== exercise.correct && (
                    <XCircle className="w-6 h-6 text-destructive" />
                  )}
                </div>
              </Card>
            ))}
          </div>

          <div className="flex gap-3 justify-between pt-4">
            <Button
              variant="outline"
              onClick={previousExercise}
              disabled={currentExercise === 0}
            >
              Previous
            </Button>
            
            {!showResult ? (
              <Button onClick={checkAnswer} disabled={selectedAnswer === null}>
                Check Answer
              </Button>
            ) : (
              <Button onClick={nextExercise} disabled={currentExercise === exercises.length - 1}>
                Next Exercise
              </Button>
            )}
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h4 className="font-bold text-lg mb-3">Progress Overview</h4>
        <div className="flex gap-2 flex-wrap">
          {exercises.map((_, idx) => (
            <div
              key={idx}
              className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold ${
                completed[idx]
                  ? "bg-success text-success-foreground"
                  : idx === currentExercise
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </Card>

      {score === exercises.length && (
        <Card className="p-8 bg-gradient-to-br from-success/20 to-accent/20 border-2 border-success text-center">
          <h3 className="text-3xl font-bold mb-2">🎉 Congratulations! გილოცავთ!</h3>
          <p className="text-xl">
            You've completed all exercises with a perfect score!
          </p>
          <p className="text-muted-foreground mt-2">
            თქვენ დაასრულეთ ყველა სავარჯიშო შესანიშნავად!
          </p>
        </Card>
      )}
    </div>
  );
};

export default ExercisesSection;
