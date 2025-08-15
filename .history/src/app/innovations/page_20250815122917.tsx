import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Cpu, GitBranch, Layers, Zap } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxCard } from "@/components/animations/ParallaxCard";
import { motion } from "framer-motion";

// ✅ Proper image imports
import identityImg from "@/img/Decentralized Identity Protocol.jpg";
import aiAuditImg from "@/img/AI-Powered.jpg";
import crossChainImg from "@/img/Cross-Chain.jpg";
import greenChainImg from "@/img/Sustainable Blockchain Consensus Algorithm.jpg"; // You reused Cross-Chain.jpg — consider replacing

const innovations = [
  {
    title: "Decentralized Identity Protocol",
    description:
      "A novel protocol for self-sovereign identity management, giving users full control over their personal data using zero-knowledge proofs.",
    status: "In Development",
    tags: ["Identity", "Privacy", "ZKPs"],
    icon: Cpu,
    image: identityImg,
    imageHint: "digital identity",
  },
  {
    title: "AI-Powered Smart Contract Auditing Tool",
    description:
      "An advanced tool leveraging artificial intelligence to automatically detect vulnerabilities and inefficiencies in smart contracts with higher accuracy.",
    status: "Alpha Testing",
    tags: ["AI", "Security", "Auditing"],
    icon: Zap,
    image: aiAuditImg,
    imageHint: "AI analytics",
  },
  {
    title: "Cross-Chain Bridge",
    description:
      "A seamless marketplace allowing users to trade NFTs across multiple blockchain networks, enhancing liquidity and accessibility for digital collectibles.",
    status: "Live",
    tags: ["NFTs", "Interoperability", "Marketplace"],
    icon: Layers,
    image: crossChainImg,
    imageHint: "NFT art",
  },
  {
    title: "Sustainable Blockchain Consensus Algorithm",
    description:
      "Research into a new energy-efficient consensus mechanism designed to reduce the environmental impact of blockchain networks without compromising security.",
    status: "Research Phase",
    tags: ["Sustainability", "Consensus", "GreenTech"],
    icon: GitBranch,
    image: greenChainImg,
    imageHint: "green energy",
  },
];

export default function InnovationsPage() {
  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen space-y-20">
      <section className="text-center pt-16">
        <Reveal>
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Our Innovations
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the cutting-edge projects and research we're working on to
            push the boundaries of blockchain technology.
          </p>
        </Reveal>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10">
          {innovations.map((innovation, index) => (
            <Reveal key={index} delay={index * 0.1} className="h-full">
              <ParallaxCard className="h-full">
                <Card className="group bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-blue-400 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/50 overflow-hidden h-full flex flex-col">
                  <motion.div 
                    className="relative h-64 w-full overflow-hidden flex-shrink-0"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src={innovation.image}
                      alt={innovation.title}
                      fill
                      style={{ objectFit: "cover" }}
                      className="transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={innovation.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                  <CardHeader className="pb-4 flex-shrink-0">
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl w-fit"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <innovation.icon className="h-7 w-7 text-white" />
                      </motion.div>
                      <CardTitle className="font-headline text-2xl md:text-3xl text-gray-800">
                        {innovation.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <CardDescription className="text-gray-600 mb-6 text-base leading-relaxed">
                      {innovation.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {innovation.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-sm border-blue-200 text-blue-700 hover:bg-blue-50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ParallaxCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}