import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Play, MessageSquare, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

export default function Index() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("students");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Lokachakra | Decentralized Ecosystems";
  }, []);

  const categories = [
    { id: "students", label: "Students" },
    { id: "founders", label: "Founders / CO-Founders" },
    { id: "investors", label: "Investors" },
    { id: "accelerators", label: "Accelerators & Incubators" },
    { id: "executives", label: "Executives" },
    { id: "legal", label: "Legal / Regulatory" },
  ];

  const additionalCategories = [
    "Authorities",
    "IT & Cybersecurity",
    "Talent Engagement",
    "SMEs / Experts",
    "Exit Planner",
  ];

  const visionCards = [
    {
      title: "Interoperability",
      description: "Building systems that seamlessly connect with existing tools and platforms",
    },
    {
      title: "Decentralization",
      description: "Distributing decision-making power across all participants in the ecosystem",
    },
    {
      title: "Incentivization",
      description: "Rewarding contributions proportionally to their impact on the ecosystem",
    },
    {
      title: "Inclusivity",
      description: "Ensuring all stakeholders can participate regardless of background or resources",
    },
    {
      title: "Interoperability",
      description: "Building systems that seamlessly connect with existing tools and platforms",
    },
  ];

  const whoCanJoin = [
    "Professionals returning after a career break",
    "Tech & business experts seeking reskilling",
    "Mid/senior-level practitioners ready for hands-on roles",
    "Passionate contributors in tech, product, or strategy",
  ];

  const whyJoinPoints = [
    "Hands-on contribution to live modules & real products",
    "Flexible formats: weekends or intensives",
    "Tracks in AI, Web3, Product, Architecture & more",
    "On-Chain Proof-of-Work Certification",
    "Access to dedicated communities & mentors",
    "Available all solutions for your all problems in a one platform",
  ];

  const faqItems = [
    { question: "Is this paid?", answer: "Lokachakra offers both free and incentivized participation models depending on the track and contribution level." },
    { question: "Could this lead to paid work?", answer: "Yes, many participants use the proof-of-work certification to secure high-value roles within the ecosystem or with partners." },
    { question: "Compensation note", answer: "Rewards are distributed based on contribution impact and transparent incentive mechanisms." },
    { question: "What are the requirements to join?", answer: "Requirements vary by category, but generally we look for passion and a willingness to collaborate." },
    { question: "How do I get started?", answer: "Simply click the 'Join the alpha launch waitlist' button and fill out your details." },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-16 bg-[#0047ff] overflow-hidden min-h-[850px] flex flex-col">
        {/* Hero Content */}
        <Container className="relative z-10 flex-grow flex flex-col justify-center">
          {/* Floating Decorative Elements */}
          <div className="absolute top-[20%] left-[5%] animate-bounce opacity-30">
            <svg width="40" height="20" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 10C5 10 5 0 10 0C15 0 15 10 20 10C25 10 25 0 30 0C35 0 35 10 40 10" stroke="white" strokeWidth="2" />
            </svg>
          </div>
          <div className="absolute top-[60%] left-[10%] animate-pulse opacity-20">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <div className="absolute top-[15%] right-[40%] animate-pulse opacity-25">
            <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <h1 className="text-white">
                LOKACHAKRA A<br />
                DECENTRALIZED<br />
                ECOSYSTEMS
              </h1>
              <p className="text-white opacity-90 text-subtitle">
                Empowering entrepreneurs, researchers, corporates, students, and gig workers to engage in open innovation, collaborate across domains, and grow through incentivized participation.
              </p>
              <div className="flex flex-wrap gap-4 pt-6">
                <button
                  onClick={() => navigate("/register-ecosystem")}
                  className="bg-white text-text-dark px-10 py-5 rounded-full font-black text-xl hover:bg-gray-100 transition shadow-2xl hover:scale-105 active:scale-95 duration-200"
                >
                  Join the alpha launch waitlist
                </button>
              </div>
            </div>

            {/* Hero Graphic */}
            <div className="relative animate-in fade-in zoom-in duration-1000 flex justify-end">
              <div className="absolute inset-0 bg-blue-400/20 blur-[120px] rounded-full"></div>
              {/* Floating element near graphic */}
              <div className="absolute -top-10 right-0 animate-bounce opacity-40 hidden lg:block">
                <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 15C7.5 15 7.5 0 15 0C22.5 0 22.5 15 30 15C37.5 15 37.5 0 45 0C52.5 0 52.5 15 60 15" stroke="white" strokeWidth="2" />
                </svg>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/3bb669964c2b8f35bcca4d0c8c914da59b9ec54d?width=1200"
                alt="LOKACHAKRA Ecosystem"
                className="w-[115%] lg:w-[125%] max-w-none h-auto relative z-10 drop-shadow-[0_30px_70px_rgba(0,0,0,0.5)] -mr-[10%] lg:-mr-[15%]"
              />
            </div>
          </div>
        </Container>

        {/* The Smooth Wave - White SVG at bottom */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none translate-y-1">
          <svg
            className="w-full h-auto"
            viewBox="0 0 1440 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0,160 C480,320 960,0 1440,160 V220 H0 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Lokachakra Categories Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <Container>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-[#1a1a1a] mb-4">
              Lokachakra Categories
            </h2>
            <p className="text-gray-500 font-medium italic text-subtitle">
              Lokachakra's Ecosystem That Transforms Students
            </p>
          </div>

          {/* Category Tabs & Additional Labels */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-7 py-3 rounded-full text-[15px] font-bold transition-all duration-300 border-2",
                    activeCategory === cat.id
                      ? "bg-[#2563eb] text-white border-[#2563eb] shadow-lg shadow-blue-500/40"
                      : "border-[#2563eb]/30 text-[#2563eb] hover:border-[#2563eb] hover:bg-blue-50"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {additionalCategories.map((cat) => (
                <span
                  key={cat}
                  className="px-7 py-3 rounded-full border-2 border-[#2563eb]/30 text-[#2563eb] text-[15px] font-bold hover:border-[#2563eb] transition-colors cursor-pointer"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Category Content - The Rounded Box Container */}
          <div className="max-w-[1200px] mx-auto border-2 border-[#2563eb]/10 rounded-[60px] p-12 md:p-20 bg-white shadow-2xl shadow-blue-500/5 relative overflow-hidden">
            <div className="grid lg:grid-cols-3 gap-12 items-start relative z-10">

              {/* Struggles */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full border-2 border-[#2563eb] flex items-center justify-center mb-6 bg-white relative">
                  <svg className="w-12 h-12 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M15 7l2 2 4-4" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    <path d="M22 6s-1.5 1-1.5 3 1.5 3 1.5 3" strokeWidth="2" />
                    <path d="M19 8s-1 0.5-1 1.5 1 1.5 1 1.5" strokeWidth="2" />
                  </svg>
                  {/* Arrow to Next */}
                  <div className="hidden lg:block absolute left-[110%] top-1/2 w-[70%] h-0.5 bg-[#2563eb] -translate-y-1/2">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-3 h-3 border-t-2 border-r-2 border-[#2563eb] rotate-45"></div>
                  </div>
                </div>
                <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-4">Struggles</h3>
                <p className="text-[17px] text-gray-500 leading-relaxed font-medium px-4">
                  Students struggle to shift from academia to jobs due to limited exposure, guidance, and network.
                </p>
              </div>

              {/* How Lokachakra Helps */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full border-2 border-[#2563eb] flex items-center justify-center mb-6 bg-white relative">
                  <svg className="w-12 h-12 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  {/* Arrow to Next */}
                  <div className="hidden lg:block absolute left-[110%] top-1/2 w-[70%] h-0.5 bg-[#2563eb] -translate-y-1/2">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-3 h-3 border-t-2 border-r-2 border-[#2563eb] rotate-45"></div>
                  </div>
                </div>
                <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-4">How Lokachakra Helps</h3>
                <p className="text-[17px] text-gray-500 leading-relaxed font-medium px-4">
                  Lokachakra links students with mentors and companies to explore careers, gain experience, and build confidence.
                </p>
              </div>

              {/* Our Vision */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full border-2 border-[#2563eb] flex items-center justify-center mb-6 bg-white">
                  <svg className="w-12 h-12 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" strokeOpacity="0.3" />
                    <path d="M3 8V5a2 2 0 0 1 2-2h3" />
                    <path d="M16 3h3a2 2 0 0 1 2 2v3" />
                    <path d="M21 16v3a2 2 0 0 1-2 2h-3" />
                    <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  </svg>
                </div>
                <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-4">Our Vision</h3>
                <p className="text-[17px] text-gray-500 leading-relaxed font-medium px-4">
                  Empowering students to bridge education and industry.
                </p>
              </div>

            </div>

            <div className="text-center mt-16">
              <button
                onClick={() => navigate("/register-ecosystem")}
                className="px-10 py-3.5 rounded-full border-2 border-[#2563eb] text-[#2563eb] font-bold text-lg hover:bg-[#2563eb] hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Join the alpha launch waitlist
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* About Lokachakra Section */}
      <section className="pt-40 pb-24 lg:pt-48 bg-[#F0F4FA] relative overflow-hidden">
        {/* Smooth curve from white section above */}
        <div className="absolute inset-x-0 top-0 pointer-events-none translate-y-[-1px]">
          <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,160 C480,320 960,0 1440,160 V0 H0 Z" fill="white" />
          </svg>
        </div>

        <Container className="relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-[#1a1a1a] mb-2">
              About Lokachakra
            </h2>
            <p className="text-gray-400 font-medium text-subtitle">
              A manifesto for decentralized innovation and collaborative growth
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Illustration */}
            <div className="relative animate-in fade-in slide-in-from-left duration-1000">
              <div className="absolute -inset-10 bg-[#eef2ff] rounded-full blur-[80px] opacity-60"></div>
              <img
                src="/images/about.png"
                alt="About Lokachakra Collaboration"
                className="w-full h-auto relative z-10"
              />
            </div>

            {/* Right: Text Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-right duration-1000">
              <div className="space-y-4">
                <h3 className="text-[28px] font-bold text-[#1a1a1a]">Empowering Innovation</h3>
                <p className="text-[17px] text-gray-500 leading-relaxed font-medium">
                  At Lokachakra, we understand that life sometimes calls for a pause —
                  whether for personal growth, health, family, entrepreneurship, or exploration.
                  But stepping back doesn't mean you're out. This drive empowers experienced
                  professionals to transition into high-impact, future-tech roles within our
                  decentralized innovation ecosystem.
                </p>
                <p className="text-[17px] text-gray-500 leading-relaxed font-medium">
                  Lokachakra provides a structured framework for cross-pollination of ideas between
                  industry veterans and rising talent. Through our decentralized nodes, knowledge
                  sharing becomes an incentivized asset rather than a byproduct.
                </p>
              </div>

              <Link to="/about" className="bg-[#2563eb] text-white px-8 py-3 rounded-full font-bold text-base hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 inline-block">
                Read More
              </Link>
            </div>
          </div>
        </Container>

      </section>

      {/* Story / Genesis Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <Container className="relative z-10">
          <div>
            {/* Top Grid: Numbers and Video */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 mb-20">

              {/* Left Side (1-3) */}
              <div className="flex-1 w-full space-y-16">
                {[
                  { n: 1, t: "Siloed innovation efforts across organizations and domains" },
                  { n: 2, t: "Lack of transparent incentive mechanisms for collaboration" },
                  { n: 3, t: "Limited access to resources for early-stage innovators" }
                ].map((p) => (
                  <div key={p.n} className="flex items-center justify-end gap-6 text-right group animate-in slide-in-from-left duration-700">
                    <p className="text-[15px] font-bold text-gray-400 max-w-[220px] leading-snug group-hover:text-[#2563eb] transition-colors">
                      {p.t}
                    </p>
                    <div className="w-11 h-11 rounded-full border-2 border-[#2563eb] flex items-center justify-center flex-shrink-0 text-[#2563eb] font-extrabold text-lg group-hover:bg-[#2563eb] group-hover:text-white transition-all duration-300 shadow-md">
                      {p.n}
                    </div>
                  </div>
                ))}
              </div>

              {/* Center: Play Shape Graphics */}
              <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
                {/* Abstract Blue Outlines */}
                <div className="absolute inset-4 border-2 border-[#2563eb]/20 rounded-[60px] rotate-[15deg] animate-pulse"></div>
                <div className="absolute inset-8 border-2 border-[#2563eb]/10 rounded-[80px] -rotate-[10deg]"></div>

                {/* Play Shape Container */}
                <div className="relative z-10 w-[80%] aspect-[5/4] bg-white rounded-[40px] shadow-2xl shadow-blue-500/10 flex items-center justify-center group cursor-pointer overflow-hidden p-1">
                  <div className="w-full h-full relative rounded-[35px] overflow-hidden">
                    <img
                      src="/images/videos.png"
                      alt="Story & Genesis"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 bg-black/80 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-300">
                        <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[22px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side (4-6) */}
              <div className="flex-1 w-full space-y-16">
                {[
                  { n: 4, t: "Trust barriers between potential collaborators" },
                  { n: 5, t: "Inefficient knowledge and resource sharing" },
                  { n: 6, t: "Limited access to resources for early-stage innovators" }
                ].map((p) => (
                  <div key={p.n} className="flex items-center gap-6 text-left group animate-in slide-in-from-right duration-700">
                    <div className="w-11 h-11 rounded-full border-2 border-[#2563eb] flex items-center justify-center flex-shrink-0 text-[#2563eb] font-extrabold text-lg group-hover:bg-[#2563eb] group-hover:text-white transition-all duration-300 shadow-md">
                      {p.n}
                    </div>
                    <p className="text-[15px] font-bold text-gray-400 max-w-[220px] leading-snug group-hover:text-[#2563eb] transition-colors">
                      {p.t}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Text */}
            <div className="text-center max-w-[950px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom duration-1000">
              <h2 className="text-2xl md:text-[32px] font-black text-[#1a1a1a] tracking-tight">Story / Genesis</h2>
              <div className="space-y-6">
                <p className="text-[17px] text-gray-500 font-medium leading-relaxed">
                  Lokachakra emerged from 16+ months of intensive research and real-world validation, addressing the fragmented nature of innovation ecosystems. Our vision began with a simple question: how might we create a truly inclusive framework that incentivizes collaboration across domains while maintaining transparency and trust?
                </p>
                <p className="text-[17px] text-gray-500 font-medium leading-relaxed">
                  The result is a pioneering decentralized ecosystem built on principles of open innovation, collaborative growth, and distributed rewards — empowering all stakeholders from students to established organizations.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 lg:py-32 bg-[#0030D1] relative overflow-hidden">
        {/* Decorative Background Circles */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

        <Container className="relative z-10">
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <h2 className="text-white mb-8">
              Our Vision & Mission
            </h2>
            <p className="text-white/80 font-medium text-subtitle">
              Our vision is to create a globally accessible decentralized ecosystem where innovation thrives through trustless collaboration.
              Lokachakra aims to break down traditional barriers between industries, academia, and
              entrepreneurs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {visionCards.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-[40px] p-10 flex flex-col items-center text-center shadow-2xl hover:translate-y-[-10px] transition-all duration-500 border border-white/10 group"
              >
                <div className="w-20 h-20 rounded-full border-2 border-[#1A60FD]/20 mb-8 flex items-center justify-center group-hover:bg-[#1A60FD] group-hover:text-white transition-all duration-500">
                  <div className="w-10 h-10 rounded-full bg-[#1A60FD]/10 group-hover:bg-white/20"></div>
                </div>
                <h3 className="text-xl font-black text-text-dark mb-4">
                  {card.title}
                </h3>
                <p className="text-base font-semibold text-text-muted leading-relaxed opacity-80">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Join Us Section */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-6">
              Why Join Us
            </h2>
            <p className="text-xl text-gray-500 font-medium">
              Lokachakra's Ecosystem That Transforms Students
            </p>
          </div>

          <div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              {/* Left Points (Text - Circle) */}
              <div className="space-y-16">
                {whyJoinPoints.slice(0, 3).map((point, index) => (
                  <div key={index} className="flex items-center justify-end gap-6 text-right group">
                    <p className="text-lg text-gray-500 font-bold max-w-[250px] leading-snug">
                      {point}
                    </p>
                    <div className="w-14 h-14 rounded-full border-2 border-[#2563eb] flex items-center justify-center flex-shrink-0 text-[#2563eb] font-black text-xl group-hover:bg-[#2563eb] group-hover:text-white transition-all duration-300 shadow-lg shadow-blue-500/10">
                      {index + 1}
                    </div>
                  </div>
                ))}
              </div>

              {/* Center Image */}
              <div className="relative animate-in fade-in zoom-in duration-1000 order-first lg:order-none mb-12 lg:mb-0">
                <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-[80px] -z-10"></div>
                <img
                  src="/images/why join us.png"
                  alt="Why Join Us Illustration"
                  className="w-full h-auto max-w-[450px] mx-auto drop-shadow-2xl"
                />
              </div>

              {/* Right Points (Circle - Text) */}
              <div className="space-y-16">
                {whyJoinPoints.slice(3).map((point, index) => (
                  <div key={index} className="flex items-center gap-6 text-left group">
                    <div className="w-14 h-14 rounded-full border-2 border-[#2563eb] flex items-center justify-center flex-shrink-0 text-[#2563eb] font-black text-xl group-hover:bg-[#2563eb] group-hover:text-white transition-all duration-300 shadow-lg shadow-blue-500/10">
                      {index + 4}
                    </div>
                    <p className="text-lg text-gray-500 font-bold max-w-[250px] leading-snug">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Who Can Join Section */}
      <section className="pt-40 pb-24 lg:pt-48 lg:pb-32 bg-[#F4F8FF] relative overflow-hidden">
        {/* Smooth curve from white section above */}
        <div className="absolute inset-x-0 top-0 pointer-events-none translate-y-[-1px]">
          <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,160 C480,320 960,0 1440,160 V0 H0 Z" fill="white" />
          </svg>
        </div>
        <Container className="relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-text-dark mb-6">
              Who Can Join
            </h2>
            <p className="text-xl text-text-muted font-bold">
              Lokachakra's Ecosystem That Transforms Students
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whoCanJoin.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#3F7AFF] to-[#0030D1] rounded-[30px] p-10 flex items-center justify-center text-center shadow-xl shadow-blue-500/20 hover:scale-105 transition-transform duration-300 min-h-[180px]"
              >
                <p className="text-xl font-black text-white leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
        {/* Smooth curve from ash section above */}
        <div className="absolute inset-x-0 top-0 pointer-events-none translate-y-[-1px]">
          <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,160 C480,320 960,0 1440,160 V0 H0 Z" fill="#F4F8FF" />
          </svg>
        </div>

        <Container className="relative z-10 pt-20">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-text-dark mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-text-muted font-bold">
              Find answers to common questions about Lokachakra
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* FAQ Illustration */}
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src="/images/FAQ.png"
                alt="FAQ Illustration"
                className="w-full h-auto"
              />
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-6">
              {faqItems.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    "border-2 rounded-[24px] overflow-hidden transition-all duration-300",
                    openFaq === index ? "border-[#0030D1] bg-blue-50/30" : "border-gray-100 hover:border-[#0030D1]/30"
                  )}
                >
                  <button
                    className="w-full p-6 text-left flex items-center justify-between gap-4"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <div className="flex items-center gap-6">
                      <span className={cn(
                        "text-3xl font-black",
                        openFaq === index ? "text-[#0030D1]" : "text-text-muted/30"
                      )}>Q</span>
                      <span className="text-lg font-black text-text-dark">{item.question}</span>
                    </div>
                    <ChevronDown
                      className={cn(
                        "w-6 h-6 text-[#0030D1] transition-transform duration-300",
                        openFaq === index ? "rotate-180" : ""
                      )}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-6 pl-[5.5rem] animate-in slide-in-from-top-4 duration-300">
                      <p className="text-lg text-text-muted font-medium leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 md:py-32 bg-[#F0F4FA] relative overflow-hidden">
        {/* Smooth curve from white FAQ section */}
        <div className="absolute inset-x-0 top-0 pointer-events-none translate-y-[-1px]">
          <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,160 C480,320 960,0 1440,160 V0 H0 Z" fill="white" />
          </svg>
        </div>

        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-16 tracking-tight">
              Testimonial
            </h2>

            {/* Testimonial Card */}
            <div className="flex flex-col items-center">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full border-4 border-[#FF9F1C] overflow-hidden mb-6 shadow-lg">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Chames Jhone"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name */}
              <h3 className="text-2xl font-black text-[#1a1a1a] mb-6">Chames Jhone</h3>

              {/* Quote */}
              <p className="text-lg text-gray-500 leading-relaxed font-medium max-w-2xl mx-auto mb-10">
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Ipsum has been the industry's standard dummy text ever since the Lorem Ipsum is simply dummy text of the printing and typesetting industry. has been the industry's standard dummy text ever since the 1500s, Lorem Ipsum"
              </p>

              {/* Carousel Dots */}
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#0047ff]/30 hover:bg-[#0047ff] transition-colors cursor-pointer"></div>
                <div className="w-3 h-3 rounded-full bg-[#0047ff] shadow-md"></div>
                <div className="w-3 h-3 rounded-full bg-[#0047ff]/30 hover:bg-[#0047ff] transition-colors cursor-pointer"></div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
