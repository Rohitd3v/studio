'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Wand2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { handleHeadlineGeneration } from '@/app/actions';

interface HeadlineGeneratorProps {
  onHeadlineUpdate: (newHeadline: string) => void;
}

const formSchema = z.object({
  productName: z.string().default('CloudRise Platform'),
  targetAudience: z.string().default('Enterprise Businesses'),
  keyBenefit: z.string().default('Increased Security'),
  tone: z.string().default('Professional'),
});

export default function HeadlineGenerator({ onHeadlineUpdate }: HeadlineGeneratorProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedHeadline, setGeneratedHeadline] = useState('');
  const [error, setError] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: 'CloudRise Platform',
      targetAudience: 'Enterprise Businesses',
      keyBenefit: 'Cost Savings',
      tone: 'Professional',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedHeadline('');
    setError('');
    const result = await handleHeadlineGeneration(values);
    setIsLoading(false);
    if (result.headline) {
      setGeneratedHeadline(result.headline);
    } else {
      const errorMessage = typeof result.error === 'string' ? result.error : 'Failed to generate headline.';
      setError(errorMessage);
    }
  }

  return (
    <section id="generator" className="w-full py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Craft the Perfect Message
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
            Use our AI-powered tool to generate compelling headlines for your business needs.
            </p>
        </div>
        <Card className="shadow-lg">
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField control={form.control} name="productName" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Product Name</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="targetAudience" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Target Audience</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="keyBenefit" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Key Benefit</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="tone" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Tone</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Professional">Professional</SelectItem>
                                        <SelectItem value="Innovative">Innovative</SelectItem>
                                        <SelectItem value="Bold">Bold</SelectItem>
                                        <SelectItem value="Playful">Playful</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormItem>
                        )} />
                        <Button type="submit" disabled={isLoading} className="w-full">
                            <Wand2 className="mr-2 h-4 w-4" />
                            {isLoading ? 'Generating...' : 'Generate Headline'}
                        </Button>
                    </form>
                </Form>
                <div className="flex flex-col justify-center items-center rounded-lg border border-dashed bg-secondary/50 p-8">
                    <h3 className="text-lg font-semibold mb-4">Generated Headline</h3>
                    <div className="w-full text-center min-h-[120px] flex items-center justify-center">
                        {isLoading ? (
                             <div className="space-y-2 w-full">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4 mx-auto" />
                            </div>
                        ) : generatedHeadline ? (
                            <p className="text-2xl font-bold font-headline text-primary">{generatedHeadline}</p>
                        ) : error ? (
                            <p className="text-destructive">{error}</p>
                        ) : (
                            <p className="text-muted-foreground">Your AI-generated headline will appear here.</p>
                        )}
                    </div>
                    {generatedHeadline && !isLoading && (
                        <Button onClick={() => onHeadlineUpdate(generatedHeadline)} className="mt-4" variant="outline">
                            Use This Headline
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
