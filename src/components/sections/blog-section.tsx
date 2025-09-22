import BlogCard from '@/components/blog-card';
import { blogPosts } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function BlogSection() {
  const postsWithImages = blogPosts.map((post) => {
    const image = PlaceHolderImages.find((p) => p.id === post.imageId);
    return {
      ...post,
      imageUrl: image?.imageUrl || '',
      imageHint: image?.imageHint || '',
    };
  });

  return (
    <section id="blog" className="w-full bg-background py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            From Our Blog
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Stay updated with the latest trends and insights in cloud technology.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {postsWithImages.map((post) => (
            <BlogCard key={post.id} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
