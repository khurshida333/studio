import { leaderboard } from "@/lib/data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Crown, Medal, Award } from "lucide-react";

const getInitials = (name: string) => {
  const parts = name.split(' ');
  if (parts.length > 1) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

const RankIcon = ({ rank }: { rank: number }) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-primary" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-secondary-foreground" />;
    if (rank === 3) return <Award className="w-5 h-5 text-muted-foreground" />;
    return <span className="font-bold">{rank}</span>;
}

export default function ContestPage() {
  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
        <div className="text-center">
            <h1 className="text-3xl font-bold font-headline">Weekly Contest</h1>
            <p className="text-muted-foreground">See where you stand against other learners!</p>
        </div>
        <Card className="shadow-lg">
          <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-24 text-center">Rank</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead className="text-right">Score</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {leaderboard.map((user) => (
                        <TableRow key={user.rank} className={user.rank <= 3 ? 'bg-card-foreground/5' : ''}>
                            <TableCell className="text-center font-medium">
                                <div className="flex justify-center items-center">
                                    <RankIcon rank={user.rank} />
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <Avatar className="w-10 h-10">
                                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{user.name}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right font-semibold text-primary">{user.score.toLocaleString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
    </div>
  );
}
