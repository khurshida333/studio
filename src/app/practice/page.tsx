"use client";

import { useState } from "react";
import { practiceQuiz } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle } from "lucide-react";

export default function PracticePage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const { toast } = useToast();

  const currentQuestion = practiceQuiz[currentQuestionIndex];

  const handleAnswerSubmit = () => {
    if (!userAnswer) return;

    const isCorrect = userAnswer.toLowerCase() === currentQuestion.answer.toLowerCase();
    
    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
      toast({
        title: "Correct!",
        description: `Great job! The word was "${currentQuestion.word}".`,
      });
    } else {
      toast({
        title: "Incorrect",
        description: `That's not quite right. Give it another try!`,
        variant: "destructive",
      });
      return; // Don't advance if incorrect
    }
    
    setUserAnswer("");

    if (currentQuestionIndex < practiceQuiz.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleAnswerSubmit();
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizCompleted(false);
    setUserAnswer("");
  };

  if (quizCompleted) {
    const accuracy = Math.round((score / practiceQuiz.length) * 100);
    return (
      <div className="space-y-8 animate-in fade-in-50 duration-500 text-center">
        <h1 className="text-3xl font-bold font-headline">Quiz Results</h1>
        <Card className="w-full max-w-2xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle>Congratulations!</CardTitle>
            <CardDescription className="text-lg pt-2">You've completed the quiz.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold">Your Score: {score} / {practiceQuiz.length}</div>
            <div className="text-2xl font-medium text-primary">Accuracy: {accuracy}%</div>
            <div className="flex justify-center items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-6 h-6" />
                    <span className="font-medium">{score} Correct</span>
                </div>
                <div className="flex items-center gap-2 text-red-600">
                    <XCircle className="w-6 h-6" />
                    <span className="font-medium">{practiceQuiz.length - score} Incorrect</span>
                </div>
            </div>
            <p className="text-muted-foreground pt-4">
                {accuracy > 80 ? "Excellent work! You have a strong grasp of these words." : "Good effort! Keep practicing to improve your vocabulary."}
            </p>
          </CardContent>
          <CardFooter className="justify-center">
            <Button onClick={handleRetakeQuiz}>Retake Quiz</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
        <h1 className="text-3xl font-bold font-headline">Practice Quiz</h1>
        <Card className="w-full max-w-2xl mx-auto shadow-lg">
            <CardHeader>
            <CardTitle>Question {currentQuestionIndex + 1} of {practiceQuiz.length}</CardTitle>
            <CardDescription className="text-lg pt-2">{currentQuestion.question}</CardDescription>
            </CardHeader>
            <CardContent>
            {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
                <RadioGroup onValueChange={setUserAnswer} value={userAnswer} className="gap-4">
                    {currentQuestion.options.map((option) => (
                        <div key={option} className="flex items-center space-x-3">
                            <RadioGroupItem value={option} id={option} />
                            <Label htmlFor={option} className="text-base font-normal cursor-pointer">{option}</Label>
                        </div>
                    ))}
                </RadioGroup>
            )}
            {currentQuestion.type === 'fill-in-the-blank' && (
                <Input
                    placeholder="Type your answer..."
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="text-base"
                    aria-label="Fill in the blank answer"
                />
            )}
            </CardContent>
            <CardFooter>
            <Button onClick={handleAnswerSubmit} disabled={!userAnswer}>Submit Answer</Button>
            </CardFooter>
        </Card>
    </div>
  );
}
