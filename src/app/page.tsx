
"use client";

import { useState } from "react";
import { dailyWord } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";

export default function Home() {
  const [isFlipped, setIsFlipped] = useState(false);

  const handlePronunciation = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card from flipping when clicking the button
    if ('speechSynthesis' in window && dailyWord.word) {
      const utterance = new SpeechSynthesisUtterance(dailyWord.word);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="flex justify-center items-start h-full" aria-label="Daily Word Section">
      <div
        className="w-full max-w-2xl [perspective:1000px]"
        onClick={handleCardClick}
      >
        <div
          className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d]"
          style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {/* Card Front */}
          <div className="absolute w-full h-full [backface-visibility:hidden]">
            <Card className="w-full shadow-lg min-h-[220px] flex flex-col justify-center items-center cursor-pointer">
              <CardHeader className="text-center">
                <CardTitle className="text-4xl font-bold font-headline text-primary md:text-5xl">{dailyWord.word}</CardTitle>
                <CardDescription>Click to reveal definition</CardDescription>
              </CardHeader>
              <CardFooter>
                 <Button variant="ghost" size="icon" aria-label="Pronounce word" onClick={handlePronunciation}>
                    <Volume2 className="w-6 h-6" />
                 </Button>
              </CardFooter>
            </Card>
          </div>

          {/* Card Back */}
          <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
             <Card className="w-full shadow-lg min-h-[220px] cursor-pointer">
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
        </div>
      </div>
    </div>
  );
}
