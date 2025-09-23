'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Menu, User, LogOut, Settings } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { User as SupabaseUser } from '@supabase/supabase-js';

export default function Header() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [userRole, setUserRole] = useState<string>('user');
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      
      if (user) {
        // Get user role
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        
        if (profile) {
          setUserRole(profile.role || 'user');
        }
      }
      
      setLoading(false);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        
        if (session?.user) {
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('role')
            .eq('id', session.user.id)
            .single();
          
          if (profile) {
            setUserRole(profile.role || 'user');
          }
        } else {
          setUserRole('user');
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-2xl font-bold text-primary">
          CloudRise
        </Link>
        
        <nav className="hidden md:flex gap-6 text-lg font-medium">
            <Link href="/" className="text-foreground/70 hover:text-foreground">Home</Link>
            <Link href="/#blog" className="text-foreground/70 hover:text-foreground">Blog</Link>
            <Link href="/" className="text-foreground/70 hover:text-foreground">About</Link>
            <Link href="/" className="text-foreground/70 hover:text-foreground">Service</Link>
            <Link href="/" className="text-foreground/70 hover:text-foreground">Contact</Link>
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
                        <Link href="/" className="text-foreground/70 hover:text-foreground">Home</Link>
                        <Link href="/#blog" className="text-foreground/70 hover:text-foreground">Blog</Link>
                        <Link href="/" className="text-foreground/70 hover:text-foreground">About</Link>
                        <Link href="/" className="text-foreground/70 hover:text-foreground">Service</Link>
                        <Link href="/" className="text-foreground/70 hover:text-foreground">Contact</Link>
                        {user && userRole === 'admin' && (
                          <Link href="/admin" className="text-foreground/70 hover:text-foreground">Admin</Link>
                        )}
                    </div>
                </SheetContent>
            </Sheet>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
          {loading ? (
            <div className="w-20 h-10" />
          ) : user ? (
            <div className="flex items-center gap-4">
              {userRole === 'admin' && (
                <Button asChild variant="outline">
                  <Link href="/admin">Admin Panel</Link>
                </Button>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <User className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="outline">
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
