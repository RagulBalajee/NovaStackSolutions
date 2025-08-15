"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { HeroBackground } from "@/components/animations/HeroBackground";
import { ParallaxBackdrop } from "@/components/animations/ParallaxBackdrop";

// Import image modules
import OurMissionImg from '@/img/Our Mission.jpg';
import SmartContractImg from '@/img/Smart Contract Development.jpg';
import AuditingImg from '@/img/Smart Contract Auditing.jpg';
import ConsultingImg from '@/img/Blockchain Consulting.jpg';
import InnovationImg from '@/img/Driving Blockchain Innovation.jpg';

// Staggered animation variants for the expertise grid
const expertiseContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.05 },
  },
};

const expertiseItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function HomePage() {
  return (
    // Set the base dark background and light text for the whole page
    <div className="relative bg-background text-foreground space-y-16 md:space-y-24">
      <ParallaxBackdrop />

      {/* Hero Section */}
      {/* Changed gradient to a subtle dark theme and used a border instead of a shadow */}
      <section className="relative overflow-hidden text-center py-16 md:py-24 bg-gradient-to-br from-secondary via-background to-secondary rounded-xl border border-border">
        <HeroBackground intensity="high" />
        {/* floating gradient orbs background */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
            animate={{ x: [0, 20, -10, 0], y: [0, 10, -15, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-16 -right-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
            animate={{ x: [0, -15, 10, 0], y: [0, -10, 15, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-6 animated-gradient-text animate-fade-in-down">
            Building the Future of Web3, Block by Block
          </h1>
          {/* Adjusted paragraph text color for better contrast on a dark background */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
            NovaStack Solutions pioneers innovative blockchain solutions, empowering businesses and individuals with cutting-edge Web3 technologies.
          </p>
          <div className="flex justify-center gap-4 animate-fade-in-up animation-delay-600">
            {/* Accent button remains the same, as it should stand out */}
            <motion.div className="inline-block" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/services">Explore Services <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </motion.div>
            {/* Adjusted outline button's hover state for better visibility */}
            <motion.div className="inline-block" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" variant="outline" asChild className="border-primary text-primary hover:bg-primary/20 hover:text-primary">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </motion.div>
          </div>
        </div>
        {/* Scroll cue */}
        <motion.div
          aria-hidden
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-muted-foreground"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-6 w-6" />
          </motion.div>
        </motion.div>
      </section>

      {/* Mission Statement */}
      <section className="container mx-auto px-4 text-center">
        {/* Light theme text */}
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 animated-gradient-text">Our Mission</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Image 
            src={OurMissionImg.src}
            alt="Team working on blockchain"
            width={680}
            height={340}
            className="rounded-lg shadow-lg shadow-black/30 mx-auto mb-6"
            data-ai-hint="team collaboration"
          />
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-md md:text-lg text-muted-foreground max-w-3xl mx-auto">
            At NovaStack Solutions, our mission is to demystify blockchain technology and make its transformative power accessible to all. We are committed to developing robust, scalable, and secure Web3 solutions that drive innovation and create lasting value for our clients and the broader digital ecosystem.
          </p>
        </Reveal>
      </section>

      {/* Services Overview */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-8 text-center text-foreground">Our Expertise</h2>
        <motion.div
          className="grid md:grid-cols-3 gap-8 items-stretch perspective-1000"
          variants={expertiseContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          
          {/* Card 1: Updated to have a dark background, border, and adjusted text colors */}
          <motion.div variants={expertiseItem} className="h-full">
          <Card className="bg-card border border-border hover:border-primary/50 transition-colors duration-300 lift-on-hover tilt-on-hover hover-glow gradient-border h-full flex flex-col">
            <CardHeader className="flex-1">
              <Image 
                src={SmartContractImg.src}
                alt="Smart Contract Development"
                width={400}
                height={200}
                className="rounded-md mb-4 mx-auto"
                priority
              />
              <CardTitle className="font-headline text-foreground">Smart Contract Development</CardTitle>
              <CardDescription className="text-muted-foreground">Secure and efficient smart contracts tailored to your business logic.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="link" asChild className="text-primary p-0">
                <Link href="/services#smart-contracts">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
          </motion.div>

          {/* Card 2: Updated to have a dark background, border, and adjusted text colors */}
          <motion.div variants={expertiseItem} className="h-full">
          <Card className="bg-card border border-border hover:border-primary/50 transition-colors duration-300 lift-on-hover tilt-on-hover hover-glow gradient-border h-full flex flex-col">
            <CardHeader className="flex-1">
              <Image 
                src={AuditingImg.src}
                alt="Blockchain Auditing"
                width={400}
                height={200}
                className="rounded-md mb-4 mx-auto"
                priority
              />
              <CardTitle className="font-headline text-foreground">Blockchain Auditing</CardTitle>
              <CardDescription className="text-muted-foreground">Comprehensive security audits to ensure the integrity of your Web3 projects.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="link" asChild className="text-primary p-0">
                <Link href="/services#auditing">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
          </motion.div>

          {/* Card 3: Updated to have a dark background, border, and adjusted text colors */}
          <motion.div variants={expertiseItem} className="h-full">
          <Card className="bg-card border border-border hover:border-primary/50 transition-colors duration-300 lift-on-hover tilt-on-hover hover-glow gradient-border h-full flex flex-col">
            <CardHeader className="flex-1">
              <Image 
                src={ConsultingImg.src}
                alt="Web3 Consulting"
                width={400}
                height={200}
                className="rounded-md mb-4 mx-auto"
                priority
              />
              <CardTitle className="font-headline text-foreground">Web3 Consulting</CardTitle>
              <CardDescription className="text-muted-foreground">Expert guidance to navigate the complexities of the blockchain landscape.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="link" asChild className="text-primary p-0">
                <Link href="/services#consulting">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
          </motion.div>
        </motion.div>
      </section>

      {/* Innovation Highlight */}
      <section className="container mx-auto px-4">
        {/* Used a slightly transparent dark background for this container */}
        <Reveal>
          <div className="bg-card border border-border p-8 md:p-12 rounded-xl shadow-lg shadow-black/10 flex flex-col md:flex-row items-center gap-8 tilt-on-hover hover-glow gradient-border">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 animated-gradient-text">Driving Blockchain Innovation</h2>
              <p className="text-md md:text-lg text-muted-foreground mb-6">
                We are constantly exploring new frontiers in blockchain technology. Discover our latest projects and research initiatives that are shaping the future of decentralized systems.
              </p>
              <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/innovations">View Our Portfolio <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
            <div className="flex-1">
              <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
                <Image 
                  src={InnovationImg.src}
                  alt="Blockchain innovation abstract"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-md shadow-black/20"
                  data-ai-hint="futuristic tech"
                />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}