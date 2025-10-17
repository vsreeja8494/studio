import { Skeleton } from '@/components/ui/skeleton';
import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';

export default function Loading() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-12">
      <div className="space-y-8">
        <Card className="overflow-hidden">
            <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8">
                <Skeleton className="w-32 h-32 md:w-40 md:h-40 rounded-full" />
                <div className="space-y-4 flex-grow text-center md:text-left">
                    <Skeleton className="h-12 w-3/4 mx-auto md:mx-0" />
                    <Skeleton className="h-6 w-1/2 mx-auto md:mx-0" />
                    <Skeleton className="h-5 w-1/3 mx-auto md:mx-0" />
                    <div className="flex gap-4 justify-center md:justify-start">
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <Skeleton className="h-6 w-6 rounded-full" />
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-5 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-1/3" />
            </CardHeader>
            <CardContent className="space-y-4">
                 <Skeleton className="h-20 w-full" />
                 <Skeleton className="h-20 w-full" />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
