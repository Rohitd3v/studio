import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  headline: string;
}

export default function HeroSection({ headline }: HeroSectionProps) {
  return (
    <section className="relative w-full bg-card py-20 md:py-32">
        <div className="container mx-auto max-w-4xl px-4 text-center md:px-6">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
            {headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Empowering organizations with secure, scalable, and innovative cloud infrastructure to drive growth and digital transformation.
            </p>
            <div className="mt-10 flex justify-center gap-4">
            <Button asChild size="lg" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                <Link href="#consultation">Request a Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
                <Link href="#products">Explore Products</Link>
            </Button>
            </div>
        </div>
    </section>
  );
}
