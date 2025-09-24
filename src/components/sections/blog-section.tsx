"use client";

import { useEffect, useState } from "react";
import BlogCard from "@/components/blog-card";
import { createClient } from "@/lib/supabase/client";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Tables } from "@/lib/supabase/types";
import AnimatedSection from "../animated-section";
import { MotionDiv } from "../motion";

type BlogPost = Tables<"blogs">;

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data, error } = await supabase
          .from("blogs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(6);

        if (error) {
          console.error("Error fetching posts:", error);
        } else {
          setPosts(data || []);
        }
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [supabase]);

  const postsWithImages = posts.map((post, index) => {
    const image = PlaceHolderImages[index % PlaceHolderImages.length];
    return {
      id: post.id,
      title: post.title,
      category: "Cloud Computing", // Default category
      date: new Date(post.created_at || "").toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      imageId: image?.id || "blog-post-1",
      imageUrl: image?.imageUrl || "",
      imageHint: image?.imageHint || "",
    };
  });

  if (loading) {
    return (
      <AnimatedSection id="blog" className="w-full bg-background">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
              From Our Blog
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Stay updated with the latest trends and insights in cloud
              technology.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-48 bg-muted rounded-lg mb-4"></div>
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    );
  }

  return (
    <AnimatedSection id="blog" className="w-full bg-background">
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
        {postsWithImages.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {postsWithImages.map((post, index) => (
              <MotionDiv
                key={post.id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <BlogCard {...post} />
              </MotionDiv>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No blog posts available at the moment.
            </p>
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
