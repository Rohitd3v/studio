import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-woman');
  return (
    <section className="w-full bg-background py-12 md:py-24 lg:py-32">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6 text-center md:text-left">
                    <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                        We Provide Best Business Solutions
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl md:mx-0">
                        Establish your vision and value proposition and turn them into testable prototypes.
                    </p>
                    <div className="flex justify-center md:justify-start gap-4">
                        <Button asChild size="lg">
                            <Link href="#consultation">Get Consulting</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="bg-white hover:bg-gray-100">
                            <Link href="#products">Learn more</Link>
                        </Button>
                    </div>
                </div>
                <div className="flex justify-center">
                    {heroImage && (
                        <Image
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            width={500}
                            height={500}
                            className="rounded-lg"
                            data-ai-hint={heroImage.imageHint}
                        />
                    )}
                </div>
            </div>
        </div>
    </section>
  );
}
