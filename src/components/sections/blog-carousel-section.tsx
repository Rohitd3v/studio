import BlogCard from '@/components/blog-card';
import { blogPosts } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import AnimatedSection from '../animated-section';
import { MotionDiv } from '../motion';

export default function BlogCarouselSection() {
  const postsWithImages = blogPosts.map((post) => {
    const image = PlaceHolderImages.find((p) => p.id === post.imageId);
    return {
      ...post,
      imageUrl: image?.imageUrl || '',
      imageHint: image?.imageHint || '',
    };
  });

  return (
    <AnimatedSection id="blog-carousel" className="w-full bg-background">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <MotionDiv
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
              From Our Blog
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Stay updated with the latest trends and insights in cloud
              technology.
            </p>
          </MotionDiv>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {postsWithImages.map((post, index) => (
              <CarouselItem
                key={post.id}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <MotionDiv
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="p-4">
                    <BlogCard {...post} />
                  </div>
                </MotionDiv>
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