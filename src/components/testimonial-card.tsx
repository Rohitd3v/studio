import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  logoUrl: string;
  logoHint: string;
}

export default function TestimonialCard({
  quote,
  name,
  title,
  logoUrl,
  logoHint,
}: TestimonialCardProps) {
  return (
    <Card className="h-full border-2 border-primary/10 bg-secondary/30 shadow-md">
      <CardContent className="pt-6">
        <blockquote className="text-lg italic text-foreground">
          "{quote}"
        </blockquote>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-6">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src={`https://i.pravatar.cc/150?u=${name}`} alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-muted-foreground">{title}</p>
          </div>
        </div>
        {logoUrl && (
          <div className="relative h-8 w-24">
            <Image
              src={logoUrl}
              alt={`${title} logo`}
              fill
              className="object-contain"
              data-ai-hint={logoHint}
            />
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
