import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

interface BlogCardProps {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  imageHint: string;
}

export default function BlogCard({
  id,
  title,
  category,
  date,
  imageUrl,
  imageHint,
}: BlogCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative h-60 w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            data-ai-hint={imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-6">
        <div className="flex-1">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <Badge variant="outline" className="text-primary">
              {category}
            </Badge>
            <span>{date}</span>
          </div>
          <h3 className="mt-4 font-headline text-xl font-semibold leading-snug">
            <Link href={`/blog/${id}`} className="hover:text-primary">
              {title}
            </Link>
          </h3>
        </div>
        <div className="mt-6">
          <Link
            href={`/blog/${id}`}
            className="group inline-flex items-center font-semibold text-primary"
          >
            Read More
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
