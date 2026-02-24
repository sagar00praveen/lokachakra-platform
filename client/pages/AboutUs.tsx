import Layout from "@/components/Layout";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/container";
import {
  ArrowRight,
  CheckCircle2,
  Play,
  Linkedin,
  Twitter,
  Mail,
  Globe,
  Settings,
  Users,
  Shield,
  Zap,
  Target,
  ChevronDown,
  MessageSquare
} from "lucide-react";

import { useState } from "react";

export default function AboutUs() {
  const [activeMonth, setActiveMonth] = useState(1);
  const [activeYear, setActiveYear] = useState(2024);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const roadmapData: Record<number, { title: string; desc: string }[]> = {
    2024: [
      { title: "Vision & Goal Setting", desc: "Market Research & Core Objectives" },
      { title: "Core Architecture", desc: "Tech Stack & Blueprinting" },
      { title: "Team Formation", desc: "Advisors & Founding Members" },
      { title: "MVP Prototype", desc: "Internal Alpha Development" },
      { title: "Protocol Design", desc: "Smart Contracts & Security" },
      { title: "Internal Audit", desc: "Initial Security Assessment" },
      { title: "Community Seed", desc: "Beta Tester Onboarding" },
      { title: "Strategic Hubs", desc: "Initial Node Distribution" },
      { title: "Ecosystem Beta", desc: "Live Testing Environments" },
      { title: "Partner Integration", desc: "Initial Ecosystem Apps" },
      { title: "Mainnet Genesis", desc: "Token Launch & Protocol Go" },
      { title: "Network Scaling", desc: "Post-Launch Refinement" },
    ],
    2025: [
      { title: "Global Expansion", desc: "Regional Hub Launches" },
      { title: "Governance DAO", desc: "Community Voting Portal" },
      { title: "Multi-Chain Hub", desc: "Cross-Chain Connectivity" },
      { title: "Developer SDKs", desc: "API & Tooling Suite" },
      { title: "Corporate Portal", desc: "Enterprise Client Tools" },
      { title: "Identity Vault", desc: "Self-Sovereign Identity" },
      { title: "Mobile Ecosystem", desc: "App Store Integration" },
      { title: "AI Network", desc: "Intelligent Infrastructure" },
      { title: "Privacy Layers", desc: "Advanced ZK Rollouts" },
      { title: "Incentive V2", desc: "New Reward Mechanisms" },
      { title: "Impact Registry", desc: "Proof-of-Value Systems" },
      { title: "Platform V2.0", desc: "Major Protocol Upgrade" },
    ],
    2026: [
      { title: "Sovereign Nodes", desc: "Full Mesh Infrastructure" },
      { title: "Autonomous DAOs", desc: "Self-Executing Organizations" },
      { title: "Inter-Protocol", desc: "Seamless Web3 Bridging" },
      { title: "Liquid Grants", desc: "Dynamic Funding Models" },
      { title: "Smart Contracts++", desc: "Next-Gen Logic Engine" },
      { title: "Future Hubs", desc: "Physical & Digital Spaces" },
      { title: "Mass Adoption", desc: "Scaling to 1M+ Users" },
      { title: "Protocol Labs", desc: "R&D for V3 Roadmap" },
      { title: "Token Economy", desc: "Advanced Deflationary Models" },
      { title: "Global Registry", desc: "Verifiable Public Good" },
      { title: "Network Stability", desc: "Long-term Sustainment" },
      { title: "Ecosystem V3", desc: "The Future of Innovation" },
    ]
  };

  const keyTracks = [
    "AI/ML & Intelligent Systems: LLMs, GenAI, Agentic Systems",
    "Blockchain & Web3: Smart Contracts, IPFS, Identity Systems",
    "Business Roles: Product Analysis, Agile Thinking",
    "Architecture: Enterprise & Ecosystem Architecture",
    "Leadership Roles: Managers, Mentors, Community Leaders",
    "UX/UI & Experience Design: Figma, Webflow, Framer"
  ];

  const whatYouGet = [
    "Cross-skilling in the domains/areas you're interested in",
    "Hands-on work in the role you're passionate about transitioning into",
    "Ecosystem support — mentors, peers, and live projects to build relevant experience"
  ];

  const faqItems = [
    {
      question: "Is this paid?",
      answer: "No, this is a reskilling and return-to-work drive focused on skill development and project integration rather than immediate employment."
    },
    {
      question: "Could this lead to paid work?",
      answer: "Yes, successful participants who demonstrate exceptional skills and commitment may be considered for roles within the Lokachakra ecosystem or our partner organizations."
    },
    {
      question: "Compensation note",
      answer: "Any future compensation will be based on proof-of-work, contribution value, and specific role requirements within the decentralized ecosystem."
    },
    {
      question: "How long is the program?",
      answer: "The program duration varies based on the track and individual progress, typically ranging from 3 to 6 months of active engagement."
    },
    {
      question: "Who can apply?",
      answer: "Military veterans, career-break professionals, and individuals looking to pivot into modern technology roles like AI and Web3."
    }
  ];

  const visionPoints = [
    "A student in Kenya, a founder in Mexico, a researcher in Berlin, and a mentor in Bangalore form teams instantly.",
    "Stakeholders onboard securely with verifiable identities.",
    "Ideas and contributions are tokenized for traceability and fair rewards.",
    "Projects are transparently governed through DAOs.",
    "Monetization happens via programmable, token-based reward systems.",
    "AI offers smart guidance, ensuring legal safety and data privacy."
  ];

  const coreValues = [
    { title: "Proof-of-Work Over\nProof-of-Talk", icon: <Shield className="w-8 h-8" /> },
    { title: "Decentralized\nOwnership", icon: <Settings className="w-8 h-8" /> },
    { title: "Continuous Learning\n& Growth", icon: <Zap className="w-8 h-8" /> },
    { title: "Community-First\nCollaboration", icon: <Users className="w-8 h-8" /> },
    { title: "Transparency, Integrity,\nImpact", icon: <Target className="w-8 h-8" /> },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-16 pb-32 bg-[#0047ff] overflow-hidden">
        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-white text-center lg:text-left">
              <h1 className="text-white">About Lokachakra</h1>
              <p className="opacity-90 max-w-2xl mx-auto lg:mx-0 text-subtitle font-medium">
                Lokachakra is Decentralized Ecosystem for Entrepreneurs, Corporates,
                Researchers, Gigworkers and Students for Open Innovation,
                Collaboration and Growth leveraging Incentivization.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <img
                src="/images/about.png"
                alt="About Hero"
                className="w-full max-w-md h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </Container>
        {/* Signature Liquid Wave */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none translate-y-[1px]">
          <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path
              d="M0,160 C480,320 960,0 1440,160 V220 H0 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Product Roadmap Section - Now at the top for strategy visibility */}
      <section className="pt-16 pb-0 bg-white overflow-hidden relative">
        <Container className="text-center relative z-10">
          <h2 className="text-[#1a1a1a] mb-4">Product Roadmap Timeline</h2>
          <p className="text-gray-500 mb-6 max-w-2xl mx-auto font-medium text-subtitle">
            Strategic evolution of the Lokachakra ecosystem month by month.
          </p>

          <div className="inline-flex p-1 bg-gray-50 border border-gray-100 rounded-full mb-8 shadow-sm">
            {[2024, 2025, 2026].map((year) => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={cn(
                  "px-10 py-2.5 rounded-full font-bold text-sm transition-all",
                  activeYear === year ? "bg-[#1D58EF] text-white shadow-md scale-105" : "text-gray-500 hover:bg-gray-100"
                )}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="relative w-full mx-auto h-[400px] lg:h-[480px] flex items-center">
            {/* The Zig-Zag Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-0 hidden lg:block px-4">
              <svg viewBox="0 0 1400 400" className="w-full h-[400px]" preserveAspectRatio="none">
                <path
                  d="M58,300 L175,100 L292,300 L409,100 L526,300 L643,100 L760,300 L877,100 L994,300 L1111,100 L1228,300 L1345,100"
                  fill="none"
                  stroke="#1D58EF"
                  strokeWidth="3"
                  className="animate-dash"
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-12 w-full relative z-10 gap-y-16 lg:gap-y-0 text-center">
              {[
                { month: "January", pos: "bottom", m: 1 },
                { month: "February", pos: "top", m: 2 },
                { month: "March", pos: "bottom", m: 3 },
                { month: "April", pos: "top", m: 4 },
                { month: "May", pos: "bottom", m: 5 },
                { month: "June", pos: "top", m: 6 },
                { month: "July", pos: "bottom", m: 7 },
                { month: "August", pos: "top", m: 8 },
                { month: "September", pos: "bottom", m: 9 },
                { month: "October", pos: "top", m: 10 },
                { month: "November", pos: "bottom", m: 11 },
                { month: "December", pos: "top", m: 12 },
              ].map((item, idx) => {
                const yearData = roadmapData[activeYear as keyof typeof roadmapData];
                const content = yearData && yearData[item.m - 1] ? yearData[item.m - 1] : { title: "Vision & Goal Setting", desc: "Market Research & Core Objectives" };

                return (
                  <div key={idx} className={cn(
                    "relative flex flex-col items-center transition-all duration-300",
                    item.pos === 'top' ? "lg:-translate-y-24" : "lg:translate-y-24"
                  )}>
                    {item.pos === 'top' && (
                      <div className={cn(
                        "absolute bottom-[calc(100%+20px)] w-48 text-center hidden lg:block transition-all duration-300",
                        activeMonth === item.m ? "opacity-100 scale-100" : "opacity-30 scale-95 grayscale"
                      )}>
                        <h4 className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wider mb-1">Month {item.m} ({activeYear})</h4>
                        <h5 className="text-[13px] font-black text-[#1D58EF] mb-2 leading-tight">{content.title}</h5>
                        <p className="text-[10px] text-gray-400 font-medium">{content.desc}</p>
                      </div>
                    )}

                    <div
                      onClick={() => setActiveMonth(item.m)}
                      className={cn(
                        "w-16 h-16 rounded-full border-[3px] flex items-center justify-center shadow-lg relative z-20 hover:scale-110 transition-all duration-300 cursor-pointer bg-white",
                        activeMonth === item.m ? "ring-4 ring-blue-100 border-[#1D58EF]" : "border-gray-200"
                      )}
                    >
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-tight",
                        activeMonth === item.m ? "text-[#1D58EF]" : "text-gray-400"
                      )}>
                        {item.month.slice(0, 3)}
                      </span>
                    </div>

                    {item.pos === 'bottom' && (
                      <div className={cn(
                        "absolute top-[calc(100%+20px)] w-48 text-center hidden lg:block transition-all duration-300",
                        activeMonth === item.m ? "opacity-100 scale-100" : "opacity-30 scale-95 grayscale"
                      )}>
                        <h4 className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wider mb-1">Month {item.m} ({activeYear})</h4>
                        <h5 className="text-[13px] font-black text-[#1D58EF] mb-2 leading-tight">{content.title}</h5>
                        <p className="text-[10px] text-gray-400 font-medium">{content.desc}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>

      </section>

      {/* Vision & Mission Section - Now follows Roadmap */}
      <section className="pb-24 pt-0 bg-[#f1f5f9] relative overflow-hidden">
        {/* Top Curve - Restored as requested */}
        <div className="absolute inset-x-0 top-0 pointer-events-none -translate-y-[1px]">
          <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,160 C480,320 960,0 1440,160 V0 H0 Z" fill="white" />
          </svg>
        </div>
        <Container className="relative z-10 pt-0">
          {/* Vision Content */}
          <div className="text-center mb-12 animate-in fade-in slide-in-from-top duration-1000">
            <h2 className="text-[#1a1a1a] mb-8">The Vision</h2>
            <p className="text-gray-500 font-medium italic text-subtitle">Imagine a decentralized ecosystem where</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <div className="space-y-6">
                {(visionPoints || []).map((pt, idx) => (
                  <div key={idx} className="flex gap-4 items-start group">
                    <div className="w-4 h-4 rotate-45 bg-blue-600 flex-shrink-0 mt-1.5 transition-transform group-hover:scale-125"></div>
                    <p className="text-lg font-bold text-gray-500 leading-snug">{pt}</p>
                  </div>
                ))}
              </div>
              <p className="text-lg font-bold text-gray-500 leading-relaxed pt-4">
                This is the world <span className="text-blue-600">Lokachakra</span> is building — a <span className="text-blue-600">decentralized global platform</span> where open innovation, collaboration, and growth transcend boundaries.
              </p>
            </div>

            <div className="relative flex items-center justify-center animate-in fade-in slide-in-from-right duration-1000">
              <div className="absolute inset-x-0 inset-y-0 bg-blue-50/50 rounded-full blur-[100px] -z-10"></div>
              <img
                src="/images/vision.png"
                alt="The Vision"
                className="w-full max-w-[350px] mx-auto h-auto relative z-10 hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Our Mission Section */}
          <div className="grid lg:grid-cols-2 gap-20 items-center pb-20">
            <div className="relative order-2 lg:order-1 animate-in fade-in slide-in-from-left duration-1000">
              <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-[80px] -z-10"></div>
              <img
                src="/images/mission.png"
                alt="Our Mission"
                className="w-full max-w-[350px] mx-auto h-auto relative z-10 hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2 animate-in fade-in slide-in-from-right duration-1000">
              <h2 className="text-[#1a1a1a]">Our Mission</h2>
              <p className="text-gray-500 leading-relaxed font-bold text-subtitle">
                To solve socio-economic and entrepreneurial challenges in a secure way through innovation, proof-of-work based credibility, hands-on participation, and decentralized ownership.
              </p>
            </div>
          </div>
        </Container>

      </section>

      {/* Our Community Section */}
      <section className="relative bg-[#f8fafc] overflow-hidden pb-32">
        {/* Top Curve - Restored as requested */}
        <div className="absolute inset-x-0 top-0 pointer-events-none -translate-y-[1px]">
          <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,160 C480,320 960,0 1440,160 V0 H0 Z" fill="#f1f5f9" />
          </svg>
        </div>
        <Container className="relative z-20 pt-24 text-left">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <h2 className="text-[#1a1a1a]">Our Community</h2>
              <p className="text-gray-500 font-medium leading-relaxed max-w-lg text-subtitle">
                We are a collective of return-to-work professionals, architects, developers, designers, and emerging leaders united by a shared vision.
              </p>
              <button className="bg-[#1D58EF] text-white px-10 py-4 rounded-full font-black text-lg shadow-xl shadow-blue-500/30 hover:bg-blue-600 transition-all">
                Join Our Growing Community
              </button>
            </div>

            <div className="relative flex justify-center items-center animate-in fade-in slide-in-from-right duration-1000">
              {/* Central Badge */}
              <div className="absolute z-20 w-48 h-48 bg-[#1D58EF] rounded-full flex items-center justify-center text-center p-6 shadow-2xl border-8 border-white">
                <span className="text-white font-black text-2xl leading-tight">Join Community</span>
              </div>

              {/* Illustration Placeholder - Representing the circle of people */}
              <div className="relative w-full max-w-[350px] aspect-square rounded-full border-2 border-dashed border-blue-100 flex items-center justify-center animate-[spin_60s_linear_infinite]">
                <img
                  src="/images/community.png"
                  alt="Community Circle"
                  className="w-full h-full object-contain opacity-80"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Global Impact Section - Restored */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-50/20 -z-10 skew-y-1 transform origin-right"></div>
        <Container>
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="flex justify-center lg:justify-start order-2 lg:order-1 animate-in fade-in slide-in-from-left duration-1000">
              <div className="relative group">
                <div className="absolute inset-0 bg-blue-400 blur-[100px] opacity-10 rounded-full group-hover:opacity-20 transition-opacity"></div>
                {/* Globe Illustration */}
                <div className="w-full max-w-[400px] aspect-square flex items-center justify-center relative z-10">
                  <div className="absolute inset-0 border-2 border-dashed border-blue-200 rounded-full animate-[spin_40s_linear_infinite]"></div>
                  <img
                    src="/images/globe.png"
                    alt="Global Impact"
                    className="w-full h-full object-contain relative z-20 drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-8 order-1 lg:order-2 text-left animate-in fade-in slide-in-from-right duration-1000">
              <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] tracking-tight">Global Impact</h2>
              <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-xl">
                With contributors from over 12 countries and partnerships with institutions and enterprises, we stand as a global perspective with local relevance.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-[#1D58EF] font-black text-lg group">
                Building the Future Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-white text-center">
        <Container>
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-4">Core Values</h2>
            <p className="text-xl text-gray-500 font-medium">Imagine a decentralized ecosystem where</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {coreValues.map((value, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-100 rounded-[32px] p-8 flex flex-col items-center text-center shadow-xl hover:shadow-2xl hover:border-blue-200 transition-all duration-300 group hover:-translate-y-2">
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-[#1D58EF] mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-[17px] font-black text-[#1a1a1a] leading-tight whitespace-pre-line">
                  {value.title}
                </h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats Section - Blue Bar */}
      <section className="py-24 bg-gradient-to-r from-[#0030D1] to-[#0047ff] relative overflow-hidden">
        <Container className="relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            <div className="space-y-1">
              <h4 className="text-4xl md:text-5xl font-black">06+</h4>
              <p className="text-sm md:text-base font-bold opacity-80">Incubation Partners</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-4xl md:text-5xl font-black">100+</h4>
              <p className="text-sm md:text-base font-bold opacity-80">Contributors</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-4xl md:text-5xl font-black">24+</h4>
              <p className="text-sm md:text-base font-bold opacity-80">Modules</p>
            </div>
            <div className="col-span-2 lg:col-span-1 flex flex-col items-center justify-center pt-4 lg:pt-0">
              <h4 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Possibilities</h4>
              <div className="h-1 w-12 bg-white/40 mx-auto rounded-full mt-1"></div>
            </div>
          </div>
        </Container>

      </section>

      {/* Final Action Section */}
      <section className="py-24 bg-white text-center relative">
        <Container>
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-6xl font-black text-[#1a1a1a] leading-tight">Ready to Join the Revolution?</h2>
            <p className="text-xl md:text-2xl text-gray-400 font-bold leading-relaxed">
              Whether you're a returner, a veteran, or an emerging leader — Lokachakra welcomes all who want to learn by building and grow by contributing.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-6">
              <button className="bg-[#1D58EF] text-white px-12 py-5 rounded-full font-black text-xl shadow-2xl shadow-blue-500/40 hover:scale-105 transition-all">
                Start Your Journey With Us
              </button>
              <button className="bg-white border-4 border-[#1D58EF] text-[#1D58EF] px-12 py-5 rounded-full font-black text-xl hover:bg-blue-50 transition-all">
                Book a One to One Meeting
              </button>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
