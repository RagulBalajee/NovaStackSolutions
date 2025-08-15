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
    // Light theme header with modern styling
    <header className="sticky top-0 z-50">
      <motion.div
        className="bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm"
        style={{ opacity: headerBgOpacity }}
      >
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
          <Logo className="h-7 w-7" /> {/* Use the Logo component */}
          <span className="font-headline">{SITE_NAME}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-2">
          {NAV_LINKS.map((link) => (
            <Button key={link.href} variant="ghost" asChild
              // Light theme navigation styling
              className={cn(
                "text-gray-600 hover:text-gray-800 hover:bg-blue-50",
                pathname === link.href && "text-blue-600 font-semibold bg-blue-50"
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
              {/* Light theme mobile menu trigger */}
              <Button variant="outline" size="icon" className="border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            {/* Light theme mobile menu */}
            <SheetContent side="right" className="w-3/4 bg-white border-l border-gray-200">
              <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
              <div className="flex flex-col space-y-4 p-6 pt-12">
              <Link href="/" className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-4" onClick={() => setIsMobileMenuOpen(false)}>
                  <Logo className="h-6 w-6" /> 
                  <span className="font-headline">{SITE_NAME}</span>
                </Link>
                {NAV_LINKS.map((link) => (
                  <Button 
                    key={link.href} 
                    variant="ghost" 
                    asChild
                    // Light theme mobile navigation
                    className={cn(
                      "justify-start text-lg py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-50",
                      pathname === link.href && "text-blue-600 font-semibold bg-blue-50"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
                <Button asChild variant="default" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg py-3 mt-4" onClick={() => setIsMobileMenuOpen(false)}>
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