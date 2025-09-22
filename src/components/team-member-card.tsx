import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

interface TeamMemberCardProps {
  name: string;
  title: string;
  imageUrl: string;
  imageHint: string;
}

export default function TeamMemberCard({
  name,
  title,
  imageUrl,
  imageHint,
}: TeamMemberCardProps) {
  return (
    <Card className="overflow-hidden text-center transition-all duration-300 hover:shadow-xl hover:scale-105">
      <CardContent className="p-0">
        <div className="relative h-80 w-full">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
            data-ai-hint={imageHint}
          />
        </div>
        <div className="p-6">
          <h3 className="font-headline text-xl font-semibold">{name}</h3>
          <p className="text-sm text-primary">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}
