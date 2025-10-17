import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Award, Trophy } from 'lucide-react';

const achievements = [
  "Dean's List for Academic Excellence (2022-2023)",
  "Winner of the university-level 'Innovate' hackathon.",
  "Published a research paper on 'Machine Learning in network security'.",
  'Certified React Developer from Coursera.',
];

export default function AchievementsCard() {
  return (
    <Card className="shadow-lg border-2 border-primary/10">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Trophy className="w-6 h-6 text-primary" />
          Achievements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 list-none">
          {achievements.map((achievement, index) => (
            <li key={index} className="flex items-start gap-3">
              <Award className="w-5 h-5 mt-1 shrink-0 text-accent" />
              <span className="text-foreground">{achievement}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
