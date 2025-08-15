"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { ParallaxCard } from "@/components/animations/ParallaxCard";
import { FloatingOrbs } from "@/components/animations/FloatingElements";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
import { AnimatedShapes, CreativeDivider, GradientText } from "@/components/animations/CreativeElements";
import { CreativeStats } from "@/components/animations/CreativeStats";
import { CreativeTestimonials } from "@/components/animations/CreativeTestimonials";
import { CreativeCTA } from "@/components/animations/CreativeCTA";

// Import image modules
import OurMissionImg from '@/img/Our Mission.jpg';
import SmartContractImg from '@/img/Smart Contract Development.jpg';
import AuditingImg from '@/img/Smart Contract Auditing.jpg';
import ConsultingImg from '@/img/Blockchain Consulting.jpg';
import InnovationImg from '@/img/Driving Blockchain Innovation.jpg';

export default function HomePage() {
  return (
    // Light theme with modern styling
    <div className="relative bg-gradient-to-br from-gray-50 via-white to-blue-50 text-gray-800 space-y-20 md:space-y-32 min-h-screen">
      <AnimatedBackground />
      <AnimatedShapes />

      {/* Hero Section */}
      <section className="relative overflow-hidden text-center py-20 md:py-32 bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-3xl border border-gray-200 shadow-2xl">
        <FloatingOrbs />
        
        <div className="relative container mx-auto px-4">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold font-headline mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <GradientText>Building the Future of Web3</GradientText>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            NovaStack Solutions pioneers innovative blockchain solutions, empowering businesses and individuals with cutting-edge Web3 technologies.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <MagneticButton asChild>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform transition-all duration-300">
                <Link href="/services">Explore Services <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </MagneticButton>
            
            <MagneticButton asChild>
              <Button size="lg" variant="outline" className="border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="container mx-auto px-4 text-center">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">
          <GradientText>Our Mission</GradientText>
        </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ParallaxCard className="mb-8">
            <motion.div
              className="relative"
              whileHover={{ 
                scale: 1.02,
                rotateY: 2,
                rotateX: 1
              }}
              transition={{ duration: 0.3 }}
            >
              <Image 
                src={OurMissionImg.src}
                alt="Team working on blockchain"
                width={800}
                height={400}
                className="rounded-2xl shadow-2xl shadow-blue-200/50 mx-auto"
                data-ai-hint="team collaboration"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent opacity-0 hover:opacity-100 rounded-2xl"
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </ParallaxCard>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            At NovaStack Solutions, our mission is to demystify blockchain technology and make its transformative power accessible to all. We are committed to developing robust, scalable, and secure Web3 solutions that drive innovation and create lasting value for our clients and the broader digital ecosystem.
          </p>
        </Reveal>
      </section>

      {/* Services Overview */}
      <section className="container mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-12 text-center">
          <GradientText>Our Expertise</GradientText>
        </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Card 1: Light theme with enhanced animations */}
          <Reveal className="h-full">
            <ParallaxCard className="h-full">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-blue-400 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/50 group overflow-hidden h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <motion.div
                    className="overflow-hidden rounded-lg mb-4"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image 
                      src={SmartContractImg.src}
                      alt="Smart Contract Development"
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                      priority
                    />
                  </motion.div>
                  <CardTitle className="font-headline text-gray-800 text-xl">Smart Contract Development</CardTitle>
                  <CardDescription className="text-gray-600">Secure and efficient smart contracts tailored to your business logic.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-end">
                  <Button variant="link" asChild className="text-blue-600 hover:text-blue-700 p-0 font-semibold self-start">
                    <Link href="/services#smart-contracts">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            </ParallaxCard>
          </Reveal>

          {/* Card 2: Light theme with enhanced animations */}
          <Reveal delay={0.1} className="h-full">
            <ParallaxCard className="h-full">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-purple-400 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-200/50 group overflow-hidden h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <motion.div
                    className="overflow-hidden rounded-lg mb-4"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image 
                      src={AuditingImg.src}
                      alt="Blockchain Auditing"
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                      priority
                    />
                  </motion.div>
                  <CardTitle className="font-headline text-gray-800 text-xl">Blockchain Auditing</CardTitle>
                  <CardDescription className="text-gray-600">Comprehensive security audits to ensure the integrity of your Web3 projects.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-end">
                  <Button variant="link" asChild className="text-purple-600 hover:text-purple-700 p-0 font-semibold self-start">
                    <Link href="/services#auditing">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            </ParallaxCard>
          </Reveal>

          {/* Card 3: Light theme with enhanced animations */}
          <Reveal delay={0.2} className="h-full">
            <ParallaxCard className="h-full">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-pink-400 transition-all duration-500 hover:shadow-2xl hover:shadow-pink-200/50 group overflow-hidden h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <motion.div
                    className="overflow-hidden rounded-lg mb-4"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image 
                      src={ConsultingImg.src}
                      alt="Web3 Consulting"
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                      priority
                    />
                  </motion.div>
                  <CardTitle className="font-headline text-gray-800 text-xl">Web3 Consulting</CardTitle>
                  <CardDescription className="text-gray-600">Expert guidance to navigate the complexities of the blockchain landscape.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-end">
                  <Button variant="link" asChild className="text-pink-600 hover:text-pink-700 p-0 font-semibold self-start">
                    <Link href="/services#consulting">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            </ParallaxCard>
          </Reveal>
        </div>
      </section>

      {/* Creative Stats Section */}
      <section className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">
              <GradientText>Our Impact in Numbers</GradientText>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover the scale of our blockchain innovations and the impact we've made in the Web3 ecosystem.
            </p>
          </div>
        </Reveal>
        
        <CreativeStats 
          stats={[
            {
              number: 150,
              label: "Smart Contracts Deployed",
              icon: () => <div className="w-8 h-8 bg-white rounded-full" />,
              color: "from-blue-500 to-blue-600"
            },
            {
              number: 50,
              label: "Projects Completed",
              icon: () => <div className="w-8 h-8 bg-white rounded-full" />,
              color: "from-purple-500 to-purple-600"
            },
            {
              number: 25,
              label: "Blockchain Audits",
              icon: () => <div className="w-8 h-8 bg-white rounded-full" />,
              color: "from-pink-500 to-pink-600"
            },
            {
              number: 1000,
              label: "Happy Clients",
              icon: () => <div className="w-8 h-8 bg-white rounded-full" />,
              color: "from-green-500 to-green-600"
            }
          ]}
        />
      </section>

      <CreativeDivider />

      {/* Testimonials Section */}
      <section className="container mx-auto px-4">
        <CreativeTestimonials 
          testimonials={[
            {
              id: 1,
              name: "Sarah Johnson",
              role: "CTO",
              company: "TechCorp",
              content: "NovaStack Solutions transformed our blockchain infrastructure with their innovative smart contract development. The team's expertise and attention to detail exceeded our expectations.",
              avatar: "/avatars/sarah.jpg",
              rating: 5
            },
            {
              id: 2,
              name: "Michael Chen",
              role: "Founder",
              company: "DeFi Startup",
              content: "Working with NovaStack was a game-changer for our DeFi platform. Their security audits gave us confidence, and their consulting helped us navigate complex regulatory challenges.",
              avatar: "/avatars/michael.jpg",
              rating: 5
            },
            {
              id: 3,
              name: "Emily Rodriguez",
              role: "Product Manager",
              company: "Blockchain Inc",
              content: "The level of innovation and creativity NovaStack brings to every project is remarkable. They don't just build solutions; they create experiences that users love.",
              avatar: "/avatars/emily.jpg",
              rating: 5
            }
          ]}
        />
      </section>

      <CreativeDivider />

      {/* Innovation Highlight */}
      <section className="container mx-auto px-4">
        <Reveal>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 p-8 md:p-12 rounded-3xl shadow-2xl shadow-blue-200/30 flex flex-col md:flex-row items-center gap-8 backdrop-blur-sm">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">
                <GradientText>Driving Blockchain Innovation</GradientText>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                We are constantly exploring new frontiers in blockchain technology. Discover our latest projects and research initiatives that are shaping the future of decentralized systems.
              </p>
              <MagneticButton asChild>
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform transition-all duration-300">
                  <Link href="/innovations">View Our Portfolio <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </MagneticButton>
            </div>
            <div className="flex-1">
              <ParallaxCard>
                <Image 
                  src={InnovationImg.src}
                  alt="Blockchain innovation abstract"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl shadow-blue-200/50 transition-all duration-500 hover:shadow-2xl"
                  data-ai-hint="futuristic tech"
                />
              </ParallaxCard>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Creative CTA Section */}
      <CreativeCTA
        title="Ready to Build the Future?"
        subtitle="Join the blockchain revolution with NovaStack Solutions. Let's create something extraordinary together."
        primaryButton={{
          text: "Start Your Project",
          href: "/contact"
        }}
        secondaryButton={{
          text: "View Our Work",
          href: "/innovations"
        }}
      />
    </div>
  );
}