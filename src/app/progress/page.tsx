
"use client";

import { userProgress, weeklyProgress } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookUp, Flame, Target, TrendingUp } from "lucide-react";
import { ProgressChart } from "@/components/progress-chart";

export default function ProgressPage() {
  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <h1 className="text-3xl font-bold font-headline">Your Progress</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Words Learned</CardTitle>
                    <BookUp className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{userProgress.wordsLearned}</div>
                    <p className="text-xs text-muted-foreground">Total words in your vocabulary</p>
                </CardContent>
            </Card>

            <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Learning Streak</CardTitle>
                    <Flame className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{userProgress.streak} days</div>
                    <p className="text-xs text-muted-foreground">Keep the flame alive!</p>
                </CardContent>
            </Card>

            <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Quiz Accuracy</CardTitle>
                    <Target className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{userProgress.accuracy}%</div>
                    <Progress value={userProgress.accuracy} className="mt-2" aria-label={`Quiz accuracy: ${userProgress.accuracy}%`} />
                </CardContent>
            </Card>
        </div>

        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <CardTitle>Weekly Progress</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <ProgressChart data={weeklyProgress} />
            </CardContent>
        </Card>
    </div>
  );
}

