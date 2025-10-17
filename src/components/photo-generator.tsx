'use client';
import { useState, useRef, ChangeEvent, FormEvent } from 'react';
import { createProfessionalPhoto } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

interface PhotoGeneratorProps {
  onPhotoGenerated: (url: string) => void;
}

export default function PhotoGenerator({
  onPhotoGenerated,
}: PhotoGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedFileUri, setSelectedFileUri] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          title: 'File too large',
          description: 'Please select an image smaller than 4MB.',
          variant: 'destructive',
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedFileUri(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedFileUri) {
      toast({
        title: 'No file selected',
        description: 'Please select a photo to generate a professional version.',
        variant: 'destructive',
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await createProfessionalPhoto(selectedFileUri);
      if (result.success && result.data) {
        onPhotoGenerated(result.data.professionalPhotoDataUri);
        toast({
          title: 'Success!',
          description: 'Your new professional photo is ready.',
        });
      } else {
        throw new Error(result.error || 'An unknown error occurred.');
      }
    } catch (error: any) {
      toast({
        title: 'Generation Failed',
        description:
          error.message || 'Could not generate the photo. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="shadow-lg border-2 border-primary/10">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Wand2 className="w-6 h-6 text-primary" />
          AI Photo Enhancer
        </CardTitle>
        <CardDescription>
          Upload a photo of yourself to generate a professional headshot with rad
          colors. For best results, use a clear, well-lit image.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="picture">Your Photo</Label>
            <Input
              id="picture"
              type="file"
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileChange}
              ref={fileInputRef}
              disabled={isGenerating}
            />
          </div>
          {selectedFileUri && (
            <div className="flex flex-col items-center pt-4">
              <p className="text-sm text-muted-foreground mb-2">Image Preview</p>
              <Image
                src={selectedFileUri}
                alt="Selected preview"
                width={150}
                height={150}
                className="rounded-lg object-cover border-2 border-border"
              />
            </div>
          )}
          <Button
            type="submit"
            disabled={isGenerating || !selectedFileUri}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate Rad Photo
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
