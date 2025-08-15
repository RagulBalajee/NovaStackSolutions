import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  Code,
  MessageSquare,
  ShieldCheck,
  Users,
  Lightbulb,
  BarChart3,
} from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxCard } from "@/components/animations/ParallaxCard";
import { motion } from "framer-motion";
import { GradientText, CreativeDivider } from "@/components/animations/CreativeElements";

// ✅ Import images at the top
import smartContractImg from "@/img/Smart Contract Development.jpg";
import auditingImg from "@/img/Smart Contract Auditing.jpg";
import consultingImg from "@/img/Blockchain Consulting.jpg";
import dappDevImg from "@/img/dApp Development.jpg";
import defiImg from "@/img/DeFi Solutions.jpg";

const services = [
  {
    id: "smart-contracts",
    icon: Code,
    title: "Smart Contract Development",
    description:
      "We design, develop, and deploy secure and efficient smart contracts for various blockchain platforms including Ethereum, Polygon, and Binance Smart Chain. Our contracts are optimized for gas efficiency and rigorously tested.",
    features: [
      "Custom Logic Implementation",
      "ERC20, ERC721, ERC1155 Standards",
      "Upgradable Contracts",
      "Gas Optimization",
    ],
    image: smartContractImg,
    imageHint: "code screen",
  },
  // {
  //   id: "auditing",
  //   icon: ShieldCheck,
  //   title: "Smart Contract Auditing",
  //   description:
  //     "Our comprehensive auditing services identify vulnerabilities and ensure the security and reliability of your smart contracts. We provide detailed reports and recommendations to mitigate risks.",
  //   features: [
  //     "Manual Code Review",
  //     "Automated Testing",
  //     "Vulnerability Assessment",
  //     "Gas Usage Analysis",
  //     "Security Best Practices",
  //   ],
  //   image: auditingImg,
  //   imageHint: "digital security",
  // },
  {
    id: "consulting",
    icon: Users,
    title: "Blockchain Consulting",
    description:
      "Navigate the complexities of the Web3 space with our expert consulting services. We help businesses understand blockchain potential, develop strategies, and implement solutions.",
    features: [
      "Strategic Planning",
      "Feasibility Studies",
      "Tokenomics Design",
      "Regulatory Guidance",
      "Market Analysis",
    ],
    image: consultingImg,
    imageHint: "team meeting",
  },
  {
    id: "dapp-development",
    icon: Lightbulb,
    title: "dApp Development",
    description:
      "Full-cycle decentralized application development, from UI/UX design to backend smart contract integration. We build user-friendly and scalable dApps for various use cases.",
    features: [
      "Frontend (React, Next.js)",
      "Backend (Node.js, Go)",
      "Wallet Integration",
      "IPFS Storage Solutions",
      "Cross-chain compatibility",
    ],
    image: dappDevImg,
    imageHint: "application interface",
  },
  {
    id: "defi-solutions",
    icon: BarChart3,
    title: "DeFi Solutions",
    description:
      "Develop innovative Decentralized Finance (DeFi) protocols and platforms, including lending, borrowing, staking, and yield farming applications, with a focus on security and capital efficiency.",
    features: [
      "Custom Protocol Development",
      "Liquidity Pool Integration",
      "Yield Farming Strategies",
      "Automated Market Makers (AMMs)",
      "Security Audits for DeFi",
    ],
    image: defiImg,
    imageHint: "financial charts",
  },
];

const testimonials = [
  {
    quote:
      "NovaStack Solutions delivered an impeccable smart contract for our DeFi project. Their attention to detail and security expertise is top-notch.",
    name: "Alice DeFi CEO",
    company: "FutureFi Corp",
    image: "https://placehold.co/100x100.png",
    imageHint: "person smiling",
  },
  {
    quote:
      "The blockchain consultation provided by NovaStack Solutions was invaluable in shaping our Web3 strategy. Highly recommended!",
    name: "Bob Innovator",
    company: "NextGen Startups",
    image: "https://placehold.co/100x100.png",
    imageHint: "professional person",
  },
  {
    quote:
      "Their auditing team found critical vulnerabilities we missed. NovaStack Solutions saved us from a potential disaster.",
    name: "Carol SecureAdmin",
    company: "SafeToken Ltd.",
    image: "https://placehold.co/100x100.png",
    imageHint: "woman portrait",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen space-y-20">
      <section className="text-center pt-16">
        <Reveal>
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Our Web3 Services
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We offer a comprehensive suite of blockchain services to bring your Web3 vision to life.
          </p>
        </Reveal>
      </section>

      {services.map((service, index) => (
        <Reveal key={service.id} delay={index * 0.1}>
          <section id={service.id} className="scroll-mt-20 container mx-auto px-4">
            <ParallaxCard>
              <Card className="overflow-hidden bg-white/90 backdrop-blur-sm border border-gray-200 transition-all duration-500 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-200/50 group">
                <div className={`grid md:grid-cols-2 gap-0`}>
                  {/* Swapped order for visual variety on every other card */}
                  <div className={`p-8 md:p-12 ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <motion.div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-2xl w-fit"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <service.icon className="h-10 w-10 text-white" />
                      </motion.div>
                      <CardTitle className="text-3xl md:text-4xl font-headline text-gray-800">
                        {service.title}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-lg text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </CardDescription>
                    <h4 className="font-semibold mb-4 text-gray-800 text-xl">Key Features:</h4>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <motion.li 
                          key={idx} 
                          className="flex items-center gap-3 text-base text-gray-600"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative min-h-[300px] md:min-h-full overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        style={{ objectFit: "cover" }}
                        className="transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint={service.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                  </div>
                </div>
              </Card>
            </ParallaxCard>
          </section>
        </Reveal>
      ))}


    </div>
  );
}