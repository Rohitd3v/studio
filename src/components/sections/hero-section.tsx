import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedSection from '../animated-section';
import { MotionDiv } from '../motion';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-woman');
  return (
    <AnimatedSection className="w-full bg-background">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <MotionDiv
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                We Provide Best Business Solutions
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl md:mx-0">
                Establish your vision and value proposition and turn them into
                testable prototypes.
              </p>
            </MotionDiv>
            <MotionDiv
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex justify-center md:justify-start gap-4"
            >
              <Button asChild size="lg">
                <Link href="#consultation">Get Consulting</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white hover:bg-gray-100"
              >
                <Link href="#products">Learn more</Link>
              </Button>
            </MotionDiv>
          </div>
          <div className="flex justify-center">
            {heroImage && (
              <MotionDiv
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={500}
                  height={500}
                  className="rounded-lg"
                  data-ai-hint={heroImage.imageHint}
                />
              </MotionDiv>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
