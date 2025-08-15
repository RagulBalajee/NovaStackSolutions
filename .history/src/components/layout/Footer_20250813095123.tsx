import { SITE_NAME } from '@/lib/constants';
import { Facebook, Twitter, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/Logo'; // Import the new Logo component

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Updated to use the main dark background for a seamless look, with a subtle top border.
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Section 1: Logo and Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary mb-2 link-underline">
              <Logo className="h-7 w-7" />
              <span className="font-headline">{SITE_NAME}</span>
            </Link>
            {/* Using a brighter text color consistent with the main page paragraphs */}
            <p className="text-muted-foreground text-sm">
              Innovating the future of blockchain technology, one block at a time.
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div>
            {/* Brighter heading color to match main page section titles */}
            <h3 className="font-semibold mb-2 text-foreground">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors link-underline">Services</Link></li>
              <li><Link href="/innovations" className="text-muted-foreground hover:text-primary transition-colors link-underline">Innovations</Link></li>
              <li><Link href="/resources" className="text-muted-foreground hover:text-primary transition-colors link-underline">Resources</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors link-underline">Contact</Link></li>
            </ul>
          </div>
          
          {/* Section 3: Contact Info */}
          <div>
            <h3 className="font-semibold mb-2 text-foreground">Connect With Us</h3>
            <p className="text-sm text-muted-foreground mt-2">
              123 Blockchain Avenue, Crypto City, ETH 12345
            </p>
             <p className="text-sm text-muted-foreground">
              <a href="mailto:novastacksolution@gmail.com" className="link-underline">novastacksolution@gmail.com</a>
            </p>
          </div>
        </div>

        {/* Copyright Section */}
        {/* Adjusted the copyright text to be slightly dimmer but still clear and readable */}
        <div className="text-center text-sm text-muted-foreground pt-8 border-t border-border">
          &copy; {currentYear} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}