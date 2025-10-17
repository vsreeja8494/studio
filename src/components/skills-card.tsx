import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BrainCircuit, Code, Users } from 'lucide-react';

const technicalSkills = [
  { name: 'JavaScript / TypeScript', level: 85 },
  { name: 'React & Next.js', level: 80 },
  { name: 'Node.js & Express', level: 75 },
  { name: 'Python', level: 70 },
  { name: 'SQL & NoSQL Databases', level: 80 },
  { name: 'HTML & CSS', level: 95 },
];

const softSkills = [
  { name: 'Problem Solving', level: 90 },
  { name: 'Teamwork & Collaboration', level: 85 },
  { name: 'Communication', level: 80 },
];

export default function SkillsCard() {
  return (
    <Card className="shadow-lg border-2 border-primary/10">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <BrainCircuit className="w-6 h-6 text-primary" />
          Skills
        </CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-headline font-semibold mb-4 flex items-center gap-2">
            <Code className="w-5 h-5 text-accent" />
            Technical Skills
          </h3>
          <div className="space-y-4">
            {technicalSkills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">
                    {skill.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {skill.level}%
                  </span>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-headline font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" />
            Soft Skills
          </h3>
          <div className="space-y-4">
            {softSkills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">
                    {skill.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {skill.level}%
                  </span>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
