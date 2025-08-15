"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE_NAME } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Logo } from '@/components/Logo'; // Import the new Logo component

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const headerBgOpacity = useTransform(scrollY, [0, 120], [0.6, 0.9]);
  const progress = useTransform(scrollY, [0, 300], [0, 1]);

  return (
    // Updated header to use a dark, semi-transparent background and a subtle bottom border
    <header className="sticky top-0 z-50">
      <motion.div
        className="bg-background/80 backdrop-blur-md border-b border-border"
        style={{ opacity: headerBgOpacity }}
      >
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:text-primary/80 transition-colors">
          <Logo className="h-7 w-7" /> {/* Use the Logo component */}
          <span className="font-headline">{SITE_NAME}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-2">
          {NAV_LINKS.map((link) => (
            <Button key={link.href} variant="ghost" asChild
              // Adjusted text colors for dark mode, keeping the primary color for the active link
              className={cn(
                "text-muted-foreground hover:text-foreground hover:bg-primary/10 link-underline",
                pathname === link.href && "text-primary font-semibold"
              )}
            >
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              {/* Styled the mobile menu trigger button for a dark theme */}
              <Button variant="outline" size="icon" className="border-border text-foreground hover:bg-secondary hover:text-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            {/* Set the slide-out menu background to dark with a border */}
            <SheetContent side="right" className="w-3/4 bg-background border-l border-border">
              <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
              <div className="flex flex-col space-y-4 p-6 pt-12">
              <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary mb-4" onClick={() => setIsMobileMenuOpen(false)}>
                  <Logo className="h-6 w-6" /> 
                  <span className="font-headline">{SITE_NAME}</span>
                </Link>
                {NAV_LINKS.map((link) => (
                  <Button 
                    key={link.href} 
                    variant="ghost" 
                    asChild
                    // Adjusted mobile link colors for readability
                    className={cn(
                      "justify-start text-lg py-3 text-muted-foreground hover:text-foreground",
                      pathname === link.href && "text-primary font-semibold bg-primary/10"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
                <Button asChild variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-3 mt-4" onClick={() => setIsMobileMenuOpen(false)}>
                  <Link href="/contact">Get a Quote</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
      {/* subtle scroll progress bar */}
      <motion.div
        className="h-0.5 bg-primary/70"
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
      />
      </motion.div>
    </header>
  );
}