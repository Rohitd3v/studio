import { createClient } from '@/lib/supabase/server'
import type { Tables } from '@/lib/supabase/types'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !data) {
    notFound()
  }

  const post = data as Tables<'blogs'>

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-3xl px-4 py-10">
        <div className="mb-6">
          <Button asChild variant="outline">
            <Link href="/">← Back to Home</Link>
          </Button>
        </div>

        <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          By {post.author} • {new Date(post.created_at || '').toLocaleDateString()}
        </p>

        <Card className="mt-8">
          <CardContent className="prose prose-neutral dark:prose-invert max-w-none py-6">
            <div className="whitespace-pre-wrap leading-7">
              {post.content}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('blogs')
    .select('title')
    .eq('id', id)
    .single()

  return {
    title: data?.title ? `${data.title} | Blog` : 'Blog Post',
  }
}
