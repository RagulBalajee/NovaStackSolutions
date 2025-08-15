import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, UserCircle } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxCard } from "@/components/animations/ParallaxCard";
import { motion } from "framer-motion";

// ✅ Import images at the top level
import smartContractImg from "@/img/Smart Contract Development.jpg";
import nftEvolutionImg from "@/img/evolution-of-nfts.jpg";
import defiFinanceImg from "@/img/defi-reshaping-finance.jpg";
import web3SecurityImg from "@/img/web3-security-best-practices.jpg";

const articles = [
  {
    title: "Understanding Smart Contracts: A Beginner's Guide",
    slug: "understanding-smart-contracts",
    category: "Blockchain Basics",
    date: "October 26, 2025",
    author: "Dr. Web Three",
    excerpt:
      "Dive into the world of smart contracts. Learn what they are, how they work, and their potential to revolutionize industries.",
    image: smartContractImg,
    imageHint: "code screen",
  },
  {
    title: "The Evolution of NFTs: From Art to Utility",
    slug: "evolution-of-nfts",
    category: "NFTs",
    date: "November 5, 2025",
    author: "Crypto Casey",
    excerpt:
      "Explore the journey of Non-Fungible Tokens, from digital art and collectibles to their expanding utility in various sectors.",
    image: nftEvolutionImg,
    imageHint: "NFT art",
  },
  {
    title: "Decentralized Finance (DeFi): Reshaping the Financial Landscape",
    slug: "defi-reshaping-finance",
    category: "DeFi",
    date: "November 15, 2025",
    author: "Finance Fiona",
    excerpt:
      "An in-depth look at DeFi, its core components, benefits, risks, and how it's challenging traditional finance.",
    image: defiFinanceImg,
    imageHint: "financial data",
  },
  {
    title: "Web3 Security Best Practices for Users and Developers",
    slug: "web3-security-best-practices",
    category: "Security",
    date: "November 28, 2025",
    author: "Secure Sam",
    excerpt:
      "Essential security tips and practices for both users interacting with dApps and developers building on Web3.",
    image: web3SecurityImg,
    imageHint: "digital security",
  },
];

export default function ResourcesPage() {
  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen space-y-20">
      <section className="text-center pt-16">
        <Reveal>
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Web3 & Blockchain Insights
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay informed with our latest articles, guides, and analyses on
            blockchain technology and the Web3 ecosystem.
          </p>
        </Reveal>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.08} className="h-full">
              <ParallaxCard className="h-full">
                <Card className="group flex flex-col overflow-hidden bg-white/80 backdrop-blur-sm border border-gray-200 transition-all duration-500 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-200/50 h-full">
                  <Link href={`/resources/${article.slug}`} className="block flex-shrink-0">
                    <motion.div 
                      className="relative h-56 w-full overflow-hidden"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        style={{ objectFit: "cover" }}
                        className="transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint={article.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                  </Link>
                  <CardHeader className="pb-4 flex-shrink-0">
                    <Badge
                      variant="secondary"
                      className="w-fit mb-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent"
                    >
                      {article.category}
                    </Badge>
                    <CardTitle className="font-headline text-xl text-gray-800">
                      <Link href={`/resources/${article.slug}`} className="hover:text-blue-600 transition-colors">
                        {article.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <CardDescription className="text-gray-600 mb-6 line-clamp-3 text-base leading-relaxed">
                      {article.excerpt}
                    </CardDescription>
                    <div className="text-xs text-gray-500 space-y-2">
                      <div className="flex items-center gap-2">
                        <CalendarDays size={16} className="text-blue-500" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <UserCircle size={16} className="text-purple-500" />
                        <span>By {article.author}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex-shrink-0">
                    <Link
                      href={`/resources/${article.slug}`}
                      className="text-blue-600 font-semibold hover:text-blue-700 hover:underline flex items-center gap-2 text-sm group"
                    >
                      Read More 
                      <motion.div
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight size={16} />
                      </motion.div>
                    </Link>
                  </CardFooter>
                </Card>
              </ParallaxCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}