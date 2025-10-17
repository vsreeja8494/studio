'use client';

import { useState } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import AchievementsCard from '@/components/achievements-card';
import PhotoGenerator from '@/components/photo-generator';
import SkillsCard from '@/components/skills-card';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import placeholderImage from '@/lib/placeholder-images.json';
import AboutCard from '@/components/about-card';

const initialPhotoUrl =
  placeholderImage.placeholderImages.find(
    (img) => img.id === 'profile-photo-initial'
  )?.imageUrl ?? 'https://picsum.photos/seed/radfolio-user/400/400';

const userData = {
  name: 'Sreeja',
  rollNo: '24x31a05u1',
  address: 'Vijayawada, India',
  email: 'sreeja.dev@example.com',
  linkedin: 'https://linkedin.com/in/sreeja-dev',
  github: 'https://github.com/sreeja-dev',
};

export default function Home() {
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl);
  const name = userData.name;

  return (
    <div className="bg-background min-h-screen">
      <main className="container mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-12">
        <div className="space-y-8">
          <Card className="overflow-hidden shadow-lg border-2 border-primary/10">
            <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8">
              <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-primary shadow-md">
                <AvatarImage src={photoUrl} alt="Professional photo" />
                <AvatarFallback>{name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-center md:text-left flex-grow">
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
                  {name}
                </h1>
                <p className="text-lg text-muted-foreground mt-2">
                  Computer Science Engineering 2nd Year B.Tech
                </p>
                <div className="mt-4 flex items-center justify-center md:justify-start gap-4 text-muted-foreground">
                  <MapPin className="w-5 h-5" />
                  <span>{userData.address}</span>
                </div>
                <div className="mt-4 flex items-center justify-center md:justify-start gap-4">
                  <a
                    href={`mailto:${userData.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-6 h-6" />
                  </a>
                  <a
                    href={userData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a
                    href={userData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          <AboutCard name={userData.name} rollNo={userData.rollNo} />

          <PhotoGenerator onPhotoGenerated={setPhotoUrl} />

          <SkillsCard />

          <AchievementsCard />
        </div>
      </main>
      <footer className="text-center py-6 text-muted-foreground text-sm">
        <p>Built with Radfolio. &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
