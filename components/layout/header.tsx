'use client';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Menu, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useTheme } from '../ThemeProvider';
import { useState, useEffect } from 'react';

const navItems = [
  { name: 'Inicio', href: '/' },
  { name: 'Conceptos', href: '/concepts' },
  { name: 'Pilas', href: '/concepts/stackdemo' },
  { name: 'Colas', href: '/concepts/queuedemo' },
  { name: 'Listas', href: '/concepts/listdemo' },
  { name: 'Árboles', href: '/concepts/treedemo' },
];

export default function Header() {
  const [mounted, setMounted] = useState(false);
  let theme: 'light' | 'dark' = 'light';
  let toggleTheme = () => {};

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
    toggleTheme = themeContext.toggleTheme;
  } catch {
    // Si no hay ThemeProvider, usar valores por defecto
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="DataStructX Home">
          <div className="flex items-center gap-1">
            <ChevronLeft className="h-8 w-8 text-primary animate-point-right" />
            <span className="text-xl font-bold font-headline text-foreground">DataStructX</span>
            <ChevronRight className="h-8 w-8 text-primary animate-point-left" />
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
          {mounted && (
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="ml-2"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          )}
        </nav>
        <div className="md:hidden flex items-center gap-2">
          {mounted && (
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          )}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <div className="flex flex-col gap-6 pt-12">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
