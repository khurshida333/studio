"use client";

import { useState } from "react";
import { practiceQuiz } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function PracticePage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const { toast } = useToast();

  const currentQuestion = practiceQuiz[currentQuestionIndex];

  const handleAnswerSubmit = () => {
    if (!userAnswer) return;

    const isCorrect = userAnswer.toLowerCase() === currentQuestion.answer.toLowerCase();
    
    // Using toast for non-error feedback is acceptable here for quiz interaction
    toast({
      title: isCorrect ? "Correct!" : "Incorrect",
      description: isCorrect ? `Great job! The word was "${currentQuestion.word}".` : `That's not quite right. Give it another try!`,
      variant: isCorrect ? "default" : "destructive",
    });

    if (isCorrect) {
      setUserAnswer("");
      setCurrentQuestionIndex((prev) => (prev + 1) % practiceQuiz.length);
    }
  };
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleAnswerSubmit();
    }
  };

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
