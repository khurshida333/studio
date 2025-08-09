"use client";

import { dailyWord } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";

export default function Home() {
  const handlePronunciation = () => {
    if ('speechSynthesis' in window && dailyWord.word) {
      const utterance = new SpeechSynthesisUtterance(dailyWord.word);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="flex justify-center items-start h-full" aria-label="Daily Word Section">
      <Card className="w-full max-w-2xl shadow-lg animate-in fade-in-50 duration-500">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-4xl font-bold font-headline text-primary md:text-5xl">{dailyWord.word}</CardTitle>
            <Button variant="ghost" size="icon" aria-label="Pronounce word" onClick={handlePronunciation}>
              <Volume2 className="w-6 h-6" />
            </Button>
          </div>
          <CardDescription className="text-lg pt-1">{dailyWord.pronunciation}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-base md:text-lg">{dailyWord.definition}</p>
        </CardContent>
        <CardFooter>
          <p className="text-muted-foreground italic">e.g. "{dailyWord.example}"</p>
        </CardFooter>
      </Card>
    </div>
  );
}
