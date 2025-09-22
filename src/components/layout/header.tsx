import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <nav className="hidden md:flex gap-6 text-lg font-medium">
            <Link href="#" className="text-foreground/70 hover:text-foreground">Home</Link>
            <Link href="#" className="text-foreground/70 hover:text-foreground">About</Link>
            <Link href="#" className="text-foreground/70 hover:text-foreground">Service</Link>
            <Link href="#" className="text-foreground/70 hover:text-foreground">Contact</Link>
        </nav>
        <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <div className="grid gap-6 text-lg font-medium mt-8">
                        <Link href="#" className="text-foreground/70 hover:text-foreground">Home</Link>
                        <Link href="#" className="text-foreground/70 hover:text-foreground">About</Link>
                        <Link href="#" className="text-foreground/70 hover:text-foreground">Service</Link>
                        <Link href="#" className="text-foreground/70 hover:text-foreground">Contact</Link>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
        <div className="hidden md:flex">
          <Button asChild size="lg">
            <Link href="#consultation">Get Consulting</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
