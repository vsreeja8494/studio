import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserCircle } from 'lucide-react';

interface AboutCardProps {
  name: string;
  rollNo: string;
}

export default function AboutCard({ name, rollNo }: AboutCardProps) {
  return (
    <Card className="shadow-lg border-2 border-primary/10">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <UserCircle className="w-6 h-6 text-primary" />
          About Me
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-foreground leading-relaxed">
          I am {name} (Roll No: {rollNo}), a Computer Science Engineering 2nd year B.Tech student at Sri Indu College of Engineering and Technology, passionate about building beautiful and functional web applications. I have a strong foundation in front-end technologies like React and Next.js, as well as experience with back-end development. I am a quick learner, a collaborative team player, and I am actively seeking opportunities to apply my skills and grow as a developer.
        </p>
      </CardContent>
    </Card>
  );
}
