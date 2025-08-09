import { userProgress } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookUp, Flame, Target } from "lucide-react";

export default function ProgressPage() {
  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
        <h1 className="text-3xl font-bold font-headline">Your Progress</h1>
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
    </div>
  );
}
