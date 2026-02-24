import Layout from "@/components/Layout";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/container";
import { useState } from "react";
import {
   ArrowRight,
   CheckCircle2,
   Briefcase,
   Users,
   Shield,
   Zap,
   Target,
   GraduationCap,
   Rocket,
   Heart,
   Globe,
   Clock,
   Award,
   ChevronDown,
   MessageSquare
} from "lucide-react";

export default function ReturnToWork() {
   const programBenefits = [
      { title: "Mentorship\nProgram", icon: <Users className="w-8 h-8" /> },
      { title: "Flexible\nScheduling", icon: <Clock className="w-8 h-8" /> },
      { title: "Skill\nUpgrading", icon: <Zap className="w-8 h-8" /> },
      { title: "Community\nSupport", icon: <Heart className="w-8 h-8" /> },
      { title: "Career\nGrowth", icon: <Award className="w-8 h-8" /> },
   ];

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

   const [openFaq, setOpenFaq] = useState<number | null>(null);

   return (
      <Layout>
         {/* Hero Section - Deep Blue */}
         <section className="relative bg-[#0047ff] overflow-hidden pt-16 pb-32">
            <Container>
               <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                  <div className="space-y-6">
                     <h1 className="text-white">
                        Return-to-Work &<br />Reskilling Drive
                     </h1>
                     <p className="text-white/80 opacity-90 text-subtitle font-medium">
                        Reignite your career with hands-on innovation, future-tech skills,
                        and a decentralized ecosystem.
                     </p>
                  </div>
                  <div className="relative flex justify-center">
                     <img
                        src="/images/return.png"
                        alt="Reskilling Illustration"
                        className="w-full max-w-[500px] h-auto drop-shadow-2xl animate-float"
                     />
                  </div>
               </div>
            </Container>

            {/* Bottom Curve - White */}
            <div className="absolute inset-x-0 bottom-0 pointer-events-none translate-y-[1px]">
               <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M0,160 C480,320 960,0 1440,160 V220 H0 Z" fill="white" />
               </svg>
            </div>
         </section>

         {/* Info & Registration Section - White Background */}
         <section className="py-24 bg-white relative">
            <Container>
               {/* Banner Placeholder Image */}

               {/* Registration Card */}
               <div className="bg-white rounded-[32px] border-2 border-gray-100 p-6 md:p-8 shadow-xl mb-12 relative">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                     <div className="space-y-1 text-center md:text-left">
                        <h2 className="text-2xl font-black text-[#1a1a1a]">You're Right on Time!</h2>
                        <p className="text-sm text-gray-400 font-medium max-w-sm">
                           It's never too late to restart your journey. Be part of the Lokachakra
                           Veteran Reskilling & Return-to-Work Drive.
                        </p>
                     </div>
                     <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/register-rtw" className="bg-[#0047ff] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-blue-500/30 hover:scale-105 transition-all text-center">
                           Register Here
                        </Link>
                        <button className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-green-500/30 hover:scale-105 transition-all flex items-center gap-2">
                           Join WhatsApp Group
                        </button>
                        <button className="bg-[#FF9500] text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg shadow-orange-500/30 hover:scale-105 transition-all">
                           Schedule Now
                        </button>
                     </div>
                  </div>
               </div>

               {/* Info Cards Row */}
               <div className="grid md:grid-cols-2 gap-6">
                  {/* Key Tracks Card */}
                  <div className="bg-white rounded-[32px] border-2 border-gray-100 p-6 md:p-8 shadow-xl hover:border-blue-200 transition-all group">
                     <h3 className="text-xl font-black text-[#1a1a1a] mb-6">Key Tracks You Can Explore</h3>
                     <ul className="space-y-4">
                        {keyTracks.map((track, i) => (
                           <li key={i} className="flex items-start gap-3">
                              <div className="w-4 h-4 bg-[#0047ff] rotate-45 flex-shrink-0 mt-1" />
                              <span className="text-sm text-gray-600 font-medium leading-tight">{track}</span>
                           </li>
                        ))}
                     </ul>
                  </div>

                  {/* What You Get Card */}
                  <div className="bg-white rounded-[32px] border-2 border-gray-100 p-6 md:p-8 shadow-xl hover:border-blue-200 transition-all group">
                     <h3 className="text-xl font-black text-[#1a1a1a] mb-6">What You Get</h3>
                     <ul className="space-y-4">
                        {whatYouGet.map((item, i) => (
                           <li key={i} className="flex items-start gap-3">
                              <div className="w-4 h-4 bg-[#0047ff] rotate-45 flex-shrink-0 mt-1" />
                              <span className="text-sm text-gray-600 font-medium leading-relaxed">{item}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </Container>

         </section>

         {/* Quote Section - Blue Background */}
         <section className="py-12 bg-[#0047ff] relative overflow-hidden">
            <Container className="text-center space-y-4 relative z-10">
               <h2 className="text-white">
                  We Believe:
               </h2>
               <p className="text-white/90 italic font-bold text-subtitle">
                  "Talent Deserves a Second Chance. A Break in Career is Not a Break in Capability."
               </p>
               <p className="text-white font-black text-subtitle">
                  Technology is Evolving - and so Can You.
               </p>
            </Container>
         </section>

         {/* Program Detailed Insights Section */}
         <section className="py-20 bg-white relative">
            <Container>
               <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* Who Can Apply? Card */}
                  <div className="bg-white rounded-[32px] border-2 border-gray-100 p-8 shadow-xl hover:border-blue-200 transition-all group">
                     <h3 className="text-xl font-black text-[#1a1a1a] mb-8">Who Can Apply?</h3>
                     <ul className="space-y-5">
                        {[
                           "Veterans transitioning to tech",
                           "Professionals laid off in recent months",
                           "Women returning after career break",
                           "Jobless IT professionals",
                           "Engineers wanting to upskill",
                           "Freshers willing to work hard and learn"
                        ].map((item, i) => (
                           <li key={i} className="flex items-start gap-4">
                              <div className="w-4 h-4 bg-[#0047ff] rotate-45 flex-shrink-0 mt-1" />
                              <span className="text-sm text-gray-600 font-medium leading-tight">{item}</span>
                           </li>
                        ))}
                     </ul>
                  </div>

                  {/* What Makes Us Different? Card */}
                  <div className="bg-white rounded-[32px] border-2 border-gray-100 p-8 shadow-xl hover:border-blue-200 transition-all group">
                     <h3 className="text-xl font-black text-[#1a1a1a] mb-8">What Makes Us Different?</h3>
                     <ul className="space-y-5">
                        {[
                           "Real product exposure (not dummy projects)",
                           "Startup environment experience",
                           "Production-level DevOps practice",
                           "Modern AI & automation focus",
                           "Collaborative learning culture",
                           "Performance-based growth opportunities",
                           "We don't just train you.",
                           "We integrate you into real systems."
                        ].map((item, i) => (
                           <li key={i} className="flex items-start gap-4">
                              <div className="w-4 h-4 bg-[#0047ff] rotate-45 flex-shrink-0 mt-1" />
                              <span className="text-sm text-gray-600 font-medium leading-tight">{item}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>

               <div className="grid md:grid-cols-2 gap-8">
                  {/* Program Outcomes Card */}
                  <div className="bg-white rounded-[32px] border-2 border-gray-100 p-8 shadow-xl hover:border-blue-200 transition-all group">
                     <h3 className="text-xl font-black text-[#1a1a1a] mb-8">Program Outcomes</h3>
                     <ul className="space-y-5">
                        {[
                           "By the end of the program, participants will:",
                           "Gain confidence in modern technologies",
                           "Have real GitHub contributions",
                           "Understand production systems",
                           "Build strong DevOps & cloud foundation",
                           "Be interview-ready",
                           "Have industry-level project experience"
                        ].map((item, i) => (
                           <li key={i} className="flex items-start gap-4">
                              <div className="w-4 h-4 bg-[#0047ff] rotate-45 flex-shrink-0 mt-1" />
                              <span className="text-sm text-gray-600 font-medium leading-tight">{item}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </Container>
         </section>

         {/* FAQ Section */}
         <section className="py-24 bg-white relative overflow-hidden">
            {/* Subtle top curve for section depth */}
            <div className="absolute inset-x-0 top-0 pointer-events-none translate-y-[-1px]">
               <svg className="w-full h-auto" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M0,0 C480,80 960,0 1440,80 V0 H0 Z" fill="#F4F8FF" opacity="0.3" />
               </svg>
            </div>

            <Container className="relative z-10">
               <div className="text-center mb-16">
                  <h2 className="text-[#1a1a1a] mb-4">Frequently Asked Questions</h2>
                  <p className="text-gray-500 font-medium text-subtitle">Lokachakra's Ecosystem That Transforms Students</p>
               </div>

               <div className="grid lg:grid-cols-2 gap-16 items-center">
                  {/* FAQ Illustration */}
                  <div className="relative">
                     <div className="absolute -inset-4 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
                     <img
                        src="/images/FAQ.png"
                        alt="FAQ Illustration"
                        className="w-full max-w-[500px] mx-auto h-auto drop-shadow-2xl"
                     />
                  </div>

                  {/* FAQ Accordion */}
                  <div className="space-y-4">
                     {faqItems.map((item, index) => (
                        <div
                           key={index}
                           className={cn(
                              "border-2 rounded-[20px] overflow-hidden transition-all duration-300",
                              openFaq === index ? "border-[#0047ff] bg-blue-50/20 shadow-lg" : "border-gray-100 hover:border-gray-200"
                           )}
                        >
                           <button
                              className="w-full p-5 text-left flex items-center justify-between gap-4"
                              onClick={() => setOpenFaq(openFaq === index ? null : index)}
                           >
                              <div className="flex items-center gap-4">
                                 <span className={cn(
                                    "text-2xl font-black shrink-0",
                                    openFaq === index ? "text-[#0047ff]" : "text-gray-300"
                                 )}>Q</span>
                                 <span className="text-[16px] font-bold text-[#1a1a1a]">{item.question}</span>
                              </div>
                              <ChevronDown
                                 className={cn(
                                    "w-5 h-5 text-[#0047ff] transition-transform duration-300",
                                    openFaq === index ? "rotate-180" : ""
                                 )}
                              />
                           </button>
                           {openFaq === index && (
                              <div className="px-5 pb-5 pl-14 animate-in slide-in-from-top-2 duration-300">
                                 <p className="text-[15px] text-gray-500 font-medium leading-relaxed">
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
      </Layout>
   );
}
