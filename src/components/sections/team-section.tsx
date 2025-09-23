import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import TeamMemberCard from '@/components/team-member-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { teamMembers } from '@/lib/team-data';
import AnimatedSection from '../animated-section';

export default function TeamSection() {
  const membersWithImages = teamMembers.map((member) => {
    const image = PlaceHolderImages.find((p) => p.id === member.imageId);
    return {
      ...member,
      imageUrl: image?.imageUrl || '',
      imageHint: image?.imageHint || '',
    };
  });

  return (
    <AnimatedSection id="team" className="w-full bg-background">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Meet Our Team
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            The driving force behind our innovation and success.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {membersWithImages.map((member) => (
              <CarouselItem key={member.id} className="md:basis-1/2 lg:basis-1/4">
                <div className="p-4">
                  <TeamMemberCard {...member} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </AnimatedSection>
  );
}
