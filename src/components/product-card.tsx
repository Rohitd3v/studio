import type { LucideIcon } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface ProductCardProps {
  icon: LucideIcon;
  name: string;
  description: string;
  features: string[];
  price: string;
  pricePeriod: string;
}

export default function ProductCard({
  icon: Icon,
  name,
  description,
  features,
  price,
  pricePeriod,
}: ProductCardProps) {
  return (
    <Card className="flex flex-col transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-primary/10 p-3">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">{name}</CardTitle>
        </div>
        <CardDescription className="pt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="mt-1 h-4 w-4 flex-shrink-0 text-accent" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 pt-6">
        <div>
          <span className="text-4xl font-bold">{price}</span>
          <span className="text-muted-foreground">{pricePeriod}</span>
        </div>
        <Button className="w-full">Learn More</Button>
      </CardFooter>
    </Card>
  );
}
