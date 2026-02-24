import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, MessageSquare, User, Briefcase, Lightbulb, Building2, Globe, Search, Users, DollarSign, BookOpen, Cpu, Settings, TrendingUp, Scale, Shield, CheckCircle, Handshake, Heart, Rocket, Star, Landmark, Gavel, Clock, MoreHorizontal } from "lucide-react";
import Layout from "@/components/Layout";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

export default function Ecosystem() {
    const navigate = useNavigate();
    const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    useEffect(() => {
        document.title = "Join Ecosystem | Lokachakra";
    }, []);

    const primaryRoles = [
        { id: "students", label: "Students", Icon: User },
        { id: "professional", label: "Professional", Icon: Briefcase },
        { id: "founder", label: "Founder", Icon: Lightbulb },
        { id: "startups", label: "Startups/Biz", Icon: Building2 },
        { id: "ecosystem", label: "Ecosystem Enablers", Icon: Globe },
        { id: "researchers", label: "Researchers", Icon: Search },
        { id: "mentors", label: "Mentors", Icon: Users },
        { id: "investors", label: "Investors / VC", Icon: DollarSign },
    ];

    const specialistRoles = [
        { id: "domain", label: "Domain Expert", Icon: BookOpen },
        { id: "technical", label: "Technical Expert", Icon: Cpu },
        { id: "functional", label: "Functional Expert", Icon: Settings },
        { id: "marketing", label: "Marketing & Sales", Icon: TrendingUp },
        { id: "legal", label: "Legal / Regulatory / Compliance", Icon: Scale },
        { id: "regulatory", label: "Regulatory", Icon: Shield },
        { id: "compliance", label: "Compliance", Icon: CheckCircle },
    ];

    const additionalRoles = [
        { id: "service", label: "Service Provider", Icon: Handshake },
        { id: "community", label: "Community Leader", Icon: Heart },
        { id: "incubation", label: "Incubation / Accelerator", Icon: Rocket },
        { id: "influencer", label: "Influencer", Icon: Star },
        { id: "financial", label: "Financial Institutions", Icon: Landmark },
        { id: "government", label: "Government Authority", Icon: Gavel },
        { id: "gig", label: "Gig Worker", Icon: Clock },
        { id: "other", label: "Other", Icon: MoreHorizontal },
    ];

    const faqItems = [
        { question: "Is this paid?", answer: "Lokachakra offers both free and incentivized participation models depending on the track and contribution level." },
        { question: "Could this lead to paid work?", answer: "Yes, many participants use the proof-of-work certification to secure high-value roles within the ecosystem or with partners." },
        { question: "Compensation note", answer: "Rewards are distributed based on contribution impact and transparent incentive mechanisms." },
        { question: "How do I get started?", answer: "Choose your roles above and click the 'Join the alpha launch waitlist' button." },
        { question: "Can I select multiple roles?", answer: "Absolutely! Lokachakra is all about multidisciplinary collaboration. Select as many roles as match your profile." },
    ];

    const toggleRole = (id: string) => {
        setSelectedRoles(prev =>
            prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
        );
    };

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative pt-20 bg-[#0047ff] overflow-hidden min-h-[600px] flex flex-col items-center">
                <Container className="relative z-10 py-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                            <h1 className="text-white">
                                Join the Lokachakra<br />Ecosystem
                            </h1>
                            <p className="text-white opacity-90 text-subtitle font-medium">
                                Express your interest relative to our MVP alpha beta program. We're building a decentralized platform for open innovation and validation to have you on board when we launch.
                            </p>
                            <div className="pt-4">
                                <button
                                    onClick={() => navigate("/register-ecosystem")}
                                    className="bg-white text-text-dark px-8 py-4 rounded-full font-black text-lg hover:bg-gray-100 transition shadow-2xl hover:scale-105 active:scale-95 duration-200"
                                >
                                    Join the alpha launch waitlist
                                </button>
                            </div>
                        </div>

                        <div className="relative animate-in fade-in zoom-in duration-1000 flex items-center justify-center lg:justify-center lg:pl-20">
                            <div className="relative group">
                                {/* Decorative background elements for movement feel */}
                                <div className="absolute inset-0 bg-blue-400/20 blur-[60px] rounded-full animate-pulse"></div>

                                {/* Image Container with floating animation - Made smaller and moved left */}
                                <div className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px] rounded-[30px] overflow-hidden border-2 border-white/30 backdrop-blur-sm shadow-2xl animate-float transition-all duration-700 group-hover:scale-105 group-hover:rotate-1">
                                    <img
                                        src="/images/eco.png"
                                        alt="Ecosystem Network"
                                        className="w-full h-full object-cover scale-110"
                                    />
                                    {/* Glass sheen effect */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
                                </div>
                            </div>
                        </div>

                        {/* Custom CSS for the float animation */}
                        <style dangerouslySetInnerHTML={{
                            __html: `
                            @keyframes float {
                                0% { transform: translateY(0px) rotate(0deg); }
                                50% { transform: translateY(-20px) rotate(1deg); }
                                100% { transform: translateY(0px) rotate(0deg); }
                            }
                            .animate-float {
                                animation: float 6s ease-in-out infinite;
                            }
                        `}} />
                    </div>
                </Container>

                {/* Wave Transition */}
                <div className="absolute inset-x-0 bottom-0 pointer-events-none translate-y-1">
                    <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                        <path d="M0,160 C480,320 960,0 1440,160 V220 H0 Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Role Selection Section */}
            <section className="py-24 bg-white">
                <Container>
                    <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
                        <h2 className="text-[#1a1a1a]">
                            Please Select Your Interested Profession
                        </h2>
                        <p className="text-gray-400 font-bold text-subtitle">
                            Choose the profession that best matches your skill, passion, and career goals. This will help us tailor the user experience and provide the most relevant opportunities.
                        </p>
                    </div>

                    <div className="max-w-[1200px] mx-auto bg-white border border-blue-100 rounded-[40px] shadow-2xl shadow-blue-500/5 p-8 md:p-12">

                        {/* Selection Header */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-12 pb-8 border-b border-gray-100">
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-bold text-gray-500">You select: {selectedRoles.length} professions</span>
                                <button
                                    onClick={() => setSelectedRoles([])}
                                    className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-600 text-[13px] font-bold hover:bg-gray-200 transition"
                                >
                                    Reset Choice
                                </button>
                            </div>
                            <button
                                onClick={() => navigate("/register-ecosystem")}
                                className={cn(
                                    "px-8 py-2 rounded-full font-bold text-[14px] transition-all",
                                    selectedRoles.length > 0 ? "bg-[#2563eb] text-white shadow-lg shadow-blue-500/20" : "bg-gray-200 text-gray-400 cursor-not-allowed"
                                )}
                                disabled={selectedRoles.length === 0}
                            >
                                Join the alpha launch waitlist
                            </button>
                        </div>

                        {/* Role Groups */}
                        <div className="space-y-16">
                            {/* Primary Roles */}
                            <div>
                                <h3 className="text-[20px] font-black text-gray-800 mb-8 px-2 border-l-4 border-[#2563eb] pl-4">Primary Roles</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
                                    {primaryRoles.map((role) => (
                                        <button
                                            key={role.id}
                                            onClick={() => toggleRole(role.id)}
                                            className={cn(
                                                "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 group min-h-[140px]",
                                                selectedRoles.includes(role.id)
                                                    ? "border-[#2563eb] bg-blue-50/50 shadow-lg shadow-blue-500/10"
                                                    : "border-gray-50 bg-gray-50/30 hover:border-blue-200 hover:bg-white"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors",
                                                selectedRoles.includes(role.id) ? "bg-[#2563eb] text-white" : "bg-white text-[#2563eb] border border-blue-100"
                                            )}>
                                                <role.Icon className="w-5 h-5" />
                                            </div>
                                            <span className={cn(
                                                "text-[13px] font-bold transition-colors",
                                                selectedRoles.includes(role.id) ? "text-[#2563eb]" : "text-gray-600"
                                            )}>{role.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Specialist Roles */}
                            <div>
                                <h3 className="text-[20px] font-black text-gray-800 mb-8 px-2 border-l-4 border-[#2563eb] pl-4">Specialist Roles</h3>
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
                                    {specialistRoles.map((role) => (
                                        <button
                                            key={role.id}
                                            onClick={() => toggleRole(role.id)}
                                            className={cn(
                                                "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 group min-h-[140px]",
                                                selectedRoles.includes(role.id)
                                                    ? "border-[#2563eb] bg-blue-50/50 shadow-lg shadow-blue-500/10"
                                                    : "border-gray-50 bg-gray-50/30 hover:border-blue-200 hover:bg-white"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors",
                                                selectedRoles.includes(role.id) ? "bg-[#2563eb] text-white" : "bg-white text-[#2563eb] border border-blue-100"
                                            )}>
                                                <role.Icon className="w-5 h-5" />
                                            </div>
                                            <span className={cn(
                                                "text-[13px] font-bold text-center leading-tight transition-colors",
                                                selectedRoles.includes(role.id) ? "text-[#2563eb]" : "text-gray-600"
                                            )}>{role.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Additional Roles */}
                            <div>
                                <h3 className="text-[20px] font-black text-gray-800 mb-8 px-2 border-l-4 border-[#2563eb] pl-4">Additional Roles</h3>
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
                                    {additionalRoles.map((role) => (
                                        <button
                                            key={role.id}
                                            onClick={() => toggleRole(role.id)}
                                            className={cn(
                                                "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 group min-h-[140px]",
                                                selectedRoles.includes(role.id)
                                                    ? "border-[#2563eb] bg-blue-50/50 shadow-lg shadow-blue-500/10"
                                                    : "border-gray-50 bg-gray-50/30 hover:border-blue-200 hover:bg-white"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors",
                                                selectedRoles.includes(role.id) ? "bg-[#2563eb] text-white" : "bg-white text-[#2563eb] border border-blue-100"
                                            )}>
                                                <role.Icon className="w-5 h-5" />
                                            </div>
                                            <span className={cn(
                                                "text-[13px] font-bold text-center leading-tight transition-colors",
                                                selectedRoles.includes(role.id) ? "text-[#2563eb]" : "text-gray-600"
                                            )}>{role.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-[#F4F8FF] relative overflow-hidden">
                <Container className="relative z-10">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-text-dark">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-text-muted font-bold text-subtitle">
                            Find answers to common questions about Lokachakra
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        {/* FAQ Illustration */}
                        <div className="relative rounded-[40px] overflow-hidden shadow-2xl bg-white p-4">
                            <img
                                src="/images/FAQ.png"
                                alt="FAQ Illustration"
                                className="w-full h-auto rounded-[30px]"
                            />
                        </div>

                        {/* FAQ Accordion */}
                        <div className="space-y-4">
                            {faqItems.map((item, index) => (
                                <div
                                    key={index}
                                    className={cn(
                                        "border-2 rounded-[20px] overflow-hidden transition-all duration-300 bg-white",
                                        openFaq === index ? "border-[#0030D1]" : "border-transparent hover:border-blue-100"
                                    )}
                                >
                                    <button
                                        className="w-full p-5 text-left flex items-center justify-between gap-4"
                                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    >
                                        <div className="flex items-center gap-5">
                                            <div className={cn(
                                                "w-10 h-10 rounded-full flex items-center justify-center text-xl font-black",
                                                openFaq === index ? "bg-[#0030D1] text-white" : "bg-blue-50 text-[#0030D1]"
                                            )}>?</div>
                                            <span className="text-[16px] font-black text-text-dark">{item.question}</span>
                                        </div>
                                        <ChevronDown
                                            className={cn(
                                                "w-5 h-5 text-[#0030D1] transition-transform duration-300",
                                                openFaq === index ? "rotate-180" : ""
                                            )}
                                        />
                                    </button>
                                    {openFaq === index && (
                                        <div className="px-5 pb-5 pl-20 animate-in slide-in-from-top-4 duration-300">
                                            <p className="text-[15px] text-text-muted font-bold leading-relaxed">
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
