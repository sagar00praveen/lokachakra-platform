import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { ChevronDown, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Feedback() {
    const [rating, setRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [nps, setNps] = useState<number | null>(null);
    const [isPart1Open, setIsPart1Open] = useState(false);
    const [isPart2Open, setIsPart2Open] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        countryCode: "+91",
        phone: "",
        role: "",
        whatLiked: "",
        whatIssues: "",
        additionalComments: "",
        university: "",
        currentlyPursuing: "",
        skills: [] as string[],
        howHeard: "",
        // Part 1 selections
        nameMeaning: [] as string[],
        feelTryingToDo: [] as string[],
        understandLevel: [] as string[],
        specialThing: [] as string[],
        socialCheck: [] as string[],
        fairPrice: [] as string[],
        reallyTryingToDo: [] as string[],
        volunteerSocial: [] as string[],
        teamworkType: [] as string[],
        earningMoneyIdea: [] as string[],
        // Part 2 selections
        helpfulFeatures: [] as string[],
        nftUsefulness: [] as string[],
        desiredActivities: [] as string[],
        workingPreference: [] as string[],
        weeklyUsageTrigger: [] as string[],
        studentFeatures: [] as string[],
        expectedBenefits: [] as string[],
        careerSupport: [] as string[],
        eventParticipation: [] as string[],
        otherStudentNeeds: [] as string[]
    });

    useEffect(() => {
        document.title = "Feedback | Lokachakra";
    }, []);

    const handleReset = () => {
        setRating(0);
        setNps(null);
        setIsPart1Open(false);
        setIsPart2Open(false);
        setFormData({
            fullName: "",
            email: "",
            countryCode: "+91",
            phone: "",
            role: "",
            whatLiked: "",
            whatIssues: "",
            additionalComments: "",
            university: "",
            currentlyPursuing: "",
            skills: [],
            howHeard: "",
            nameMeaning: [],
            feelTryingToDo: [],
            understandLevel: [],
            specialThing: [],
            socialCheck: [],
            fairPrice: [],
            reallyTryingToDo: [],
            volunteerSocial: [],
            teamworkType: [],
            earningMoneyIdea: [],
            helpfulFeatures: [],
            nftUsefulness: [],
            desiredActivities: [],
            workingPreference: [],
            weeklyUsageTrigger: [],
            studentFeatures: [],
            expectedBenefits: [],
            careerSupport: [],
            eventParticipation: [],
            otherStudentNeeds: []
        });
    };

    const handleToggle = (field: keyof typeof formData, value: string) => {
        setFormData(prev => {
            const current = (prev[field] as string[]) || [];
            return {
                ...prev,
                [field]: current.includes(value)
                    ? current.filter(s => s !== value)
                    : [...current, value]
            };
        });
    };

    const isFormValid = formData.fullName && formData.email && formData.phone && formData.role && rating > 0;

    const ratingLevels = [
        { label: "Poor", emoji: "☹️" },
        { label: "Average", emoji: "😐" },
        { label: "Good", emoji: "😊" },
        { label: "Very Good", emoji: "🤩" },
        { label: "Excellent", emoji: "👑" }
    ];

    const Part1Questions = [
        {
            id: "nameMeaning",
            question: "What does the name \"Lokachakra\" make you think of?*",
            options: ["A global or inclusive network", "A traditional or cultural group", "A spiritual or symbolic community", "A future/tech-based platform", "I'm not sure / It sounds new to me", "Other (please specify)"]
        },
        {
            id: "feelTryingToDo",
            question: "Based on the name, logo, and design, what do you feel Lokachakra is trying to do?*",
            options: ["A platform that connects everyone from the startup world", "A place for students to learn and grow", "A website that helps new businesses", "Something to do with blockchain or tokens", "Not very clear", "Other (please specify)"]
        },
        {
            id: "understandLevel",
            question: "How clearly do you understand what Lokachakra is about?*",
            options: ["Very clear – it's about helping students, founders, and experts work together", "Somewhat clear – it's something related to startups and tech", "A little confusing – I need a better explanation", "Totally confusing – I don't get it", "Other (please specify)"]
        },
        {
            id: "specialThing",
            question: "What do you think is the most interesting or special thing about Lokachakra?*",
            options: ["It connects students, mentors, founders, and others on one platform", "It uses technology like blockchain and AI in a cool way", "It gives different options for different people (students, teachers, etc.)", "It wants to create a fair and open space for learning and working", "Not sure yet", "Other (please specify)"]
        },
        {
            id: "socialCheck",
            question: "If you came across Lokachakra on Instagram or YouTube, would you check it out?*",
            options: ["Yes, It sounds very interesting", "Maybe, if someone recommended it", "I'm not sure – I need to know more", "No, it doesn't look useful to me", "Other (please specify)"]
        },
        {
            id: "fairPrice",
            question: "What do you think is a fair price for using Lokachakra's services each year?*",
            options: ["₹80 ($1) – For basic use and exploring sometimes", "₹400 ($5) – For learning and doing small tasks", "₹800 ($10) – For regular users", "₹1200 ($15) – For full access and features", "Other (please specify)"]
        },
        {
            id: "reallyTryingToDo",
            question: "What do you think Lokachakra is really trying to do?*",
            options: ["A website where different people can work together easily", "A fair platform that helps new ideas grow", "It's not easy to understand yet", "Other (please specify)"]
        },
        {
            id: "volunteerSocial",
            question: "Would you like to volunteer or socialize (make new friends) through Lokachakra?*",
            options: ["Yes, I want to volunteer", "Yes, I want to meet people", "Both volunteering and socializing", "Not at the moment", "Other (please specify)"]
        },
        {
            id: "teamworkType",
            question: "Which type of teamwork would you like to do with Lokachakra?*",
            options: ["Online community teamwork", "Work with schools, colleges, or teachers", "Work with researchers and science/tech people", "Other (please specify)"]
        },
        {
            id: "earningMoneyIdea",
            question: "What do you think of Lokachakra's idea of running its platform and earning money?*",
            options: ["I think it can work well and help many people", "It's interesting but needs to be explained more", "It should give more free features to students", "It's confusing – I don't understand how it will earn or grow", "Other (please specify)"]
        }
    ];

    const Part2Questions = [
        {
            id: "helpfulFeatures",
            question: "What would be most helpful for you on Lokachakra?*",
            options: ["Getting help and advice from mentors", "Doing real startup or tech projects", "Working with smart people around the world", "Learning how to use blockchain and Web3 in real life", "Earning rewards or showing my work to others", "Other (please specify)"]
        },
        {
            id: "nftUsefulness",
            question: "If Lokachakra lets you create your own NFTs or certificates for your work, how useful is that?*",
            options: ["Very useful – I can show my skills clearly", "A little useful – might help in college or jobs", "Not sure how that works", "Not useful to me", "Other (please specify)"]
        },
        {
            id: "desiredActivities",
            question: "What kind of chances or activities would you like Lokachakra to offer?*",
            options: ["Internships and project work", "Personal guidance from experts", "Events like hackathons or student fairs", "Courses in AI, Web3, or business skills", "A way to publish ideas or research and show ownership", "Token-based rewards for good work", "Other (please specify)"]
        },
        {
            id: "workingPreference",
            question: "Would you like to work with people like founders, mentors, or international students?*",
            options: ["Yes, it sounds exciting!", "Maybe – depends on the people and task", "I prefer working with my own friends", "No – I'm not comfortable with that", "I like online work", "I like offline (in-person) work", "Other (please specify)"]
        },
        {
            id: "weeklyUsageTrigger",
            question: "What would make you use Lokachakra every week?*",
            options: ["Talks or live sessions with mentors or investors", "Real-world projects I can join", "Tech learning videos or tutorials", "Fun events like podcasts or contests", "Online festivals or meetups", "Other (please specify)"]
        },
        {
            id: "studentFeatures",
            question: "What features should Lokachakra include for students?*",
            options: ["Mentorship matching based on interest", "Trackers for skills and progress", "Opportunities to work with companies", "Flexible internships or part-time jobs", "Other (please specify)"]
        },
        {
            id: "expectedBenefits",
            question: "What benefits do you expect from Lokachakra?*",
            options: ["Career guidance from experts", "Finding jobs or startup teammates", "Building a strong network with professionals", "Other (please specify)"]
        },
        {
            id: "careerSupport",
            question: "How can Lokachakra support your career or life goals?*",
            options: ["Help me connect with big people in the industry", "Show my skills to the world in a proper way", "Reward me through tokens or recognition", "Give me access to experts and universities", "Let me work with others across the globe", "Other (please specify)"]
        },
        {
            id: "eventParticipation",
            question: "Would you like to join events like hackathons, summits, or meetups by Lokachakra?*",
            options: ["Yes, for sure!", "Maybe, if I find it useful", "No, I don't attend such things", "I prefer online events", "I prefer offline (physical) events", "Other (please specify)"]
        },
        {
            id: "otherStudentNeeds",
            question: "What other things should Lokachakra give students?*",
            options: ["Learning content on blockchain/Web3", "Networking with startup founders and investors", "Help in finding internships or jobs", "Tools, templates, and guides for projects", "Other (please specify)"]
        }
    ];

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative pt-20 bg-[#0047ff] overflow-hidden min-h-[600px] flex flex-col items-center">
                <Container className="relative z-10 py-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight uppercase">
                                USERS FEEDBACK FOR<br />LOKACHAKRA
                            </h1>
                            <p className="text-white text-lg md:text-xl font-medium leading-relaxed max-w-xl opacity-90">
                                Your feedback is crucial to help us improve the Lokachakra platform.
                                Please select your role and answer a few questions to help us serve you better.
                            </p>
                        </div>

                        <div className="relative animate-in fade-in zoom-in duration-1000 flex justify-center">
                            <div className="absolute inset-0 bg-blue-400/20 blur-[100px] rounded-full"></div>
                            <img
                                src="https://api.builder.io/api/v1/image/assets/TEMP/3bb669964c2b8f35bcca4d0c8c914da59b9ec54d?width=1200"
                                alt="Feedback Illustration"
                                className="w-full max-w-[500px] h-auto relative z-10 drop-shadow-2xl"
                            />
                        </div>
                    </div>
                </Container>

                <div className="absolute inset-x-0 bottom-0 pointer-events-none translate-y-1">
                    <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                        <path d="M0,160 C480,320 960,0 1440,160 V220 H0 Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Why Feedback Matters */}
            <section className="py-24 bg-white">
                <Container>
                    <div className="max-w-[1200px] mx-auto bg-white border border-gray-100 rounded-[40px] shadow-2xl shadow-blue-500/5 p-12 md:p-16">
                        <h2 className="text-[32px] md:text-[40px] font-black text-[#1a1a1a] text-center mb-16 tracking-tight">
                            Why Your Feedback Matters
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-white border border-gray-100 rounded-[30px] p-8 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow group">
                                    <h3 className="text-xl font-black text-[#1a1a1a]">Product Development</h3>
                                    <p className="text-sm text-gray-500 font-medium leading-relaxed opacity-80">
                                        Your feedback directly influences our roadmap and feature priorities.
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            {/* Form Section */}
            <section className="pb-24 bg-white">
                <Container>
                    <div className="max-w-[1200px] mx-auto bg-white border border-gray-100 rounded-[40px] shadow-2xl shadow-blue-500/5 p-8 md:p-12">
                        <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
                            <div className="space-y-2">
                                <h2 className="text-[32px] font-black text-[#1a1a1a] tracking-tight">
                                    Share Your Feedback
                                </h2>
                                <p className="text-lg text-gray-400 font-bold leading-relaxed">
                                    Please provide your honest feedback about your experience with Lokachakra.
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={handleReset} className="px-8 py-3 rounded-full bg-gray-600 text-white text-[14px] font-bold hover:bg-gray-700 transition-all font-outfit uppercase tracking-wider shadow-lg shadow-gray-200">
                                    Reset Feedback
                                </button>
                                <button disabled={!isFormValid} className={cn("px-8 py-3 rounded-full text-[14px] font-bold transition-all font-outfit uppercase tracking-wider shadow-lg", isFormValid ? "bg-[#0047ff] text-white shadow-blue-500/30" : "bg-gray-200 text-gray-400 cursor-not-allowed")}>
                                    Submit Your Feedback
                                </button>
                            </div>
                        </div>

                        {/* User Info */}
                        <div className="space-y-8">
                            <h3 className="text-xl font-black text-[#1a1a1a]">User Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Full Name*</label>
                                    <input type="text" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="Enter Your Name" className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Email ID*</label>
                                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Enter Email ID" className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Contact Number*</label>
                                    <div className="flex gap-3">
                                        <div className="relative shrink-0">
                                            <select value={formData.countryCode} onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })} className="appearance-none bg-white border-2 border-gray-50 rounded-xl px-4 py-4 pr-10 font-bold text-sm outline-none focus:border-[#0047ff]">
                                                <option>+91</option>
                                                <option>+1</option>
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                        </div>
                                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="Enter Your Mobile Number" className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Select Your Role*</label>
                                    <div className="relative">
                                        <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-[#0047ff] text-gray-400">
                                            <option value="">Select Your Role</option>
                                            <option>Student</option>
                                            <option>Professional</option>
                                            <option>Founder</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* General Questions */}
                        <div className="mt-12 space-y-12">
                            <h3 className="text-2xl font-black text-[#1a1a1a] border-t pt-12">General Questions</h3>

                            <div className="space-y-6">
                                <p className="text-lg font-bold text-gray-700">Rate your experience with Lokachakra</p>
                                <div className="flex flex-wrap gap-8 items-end">
                                    {ratingLevels.map((level, index) => {
                                        const starValue = index + 1;
                                        const isActive = (hoveredRating || rating) >= starValue;
                                        return (
                                            <button
                                                key={index}
                                                onMouseEnter={() => setHoveredRating(starValue)}
                                                onMouseLeave={() => setHoveredRating(0)}
                                                onClick={() => setRating(starValue)}
                                                className="flex flex-col items-center gap-2 group transition-all transform hover:scale-110"
                                            >
                                                <div className="relative">
                                                    <Star className={cn("w-14 h-14 transition-all duration-300", isActive ? "fill-[#FFAD00] text-[#FFAD00] drop-shadow-lg" : "text-gray-200")} />
                                                    <div className="absolute inset-0 flex items-center justify-center text-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {level.emoji}
                                                    </div>
                                                </div>
                                                <span className={cn("text-xs font-black uppercase tracking-wider transition-colors", isActive ? "text-[#FFAD00]" : "text-gray-400")}>
                                                    {level.label}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">What did you like most about Lokachakra?</label>
                                    <textarea value={formData.whatLiked} onChange={(e) => setFormData({ ...formData, whatLiked: e.target.value })} placeholder="Type..." className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all min-h-[120px] resize-none text-sm" />
                                    <p className="text-[10px] text-gray-400 text-right font-bold tracking-tight">Maximum 500 Words</p>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">What issues or challenges did you face?</label>
                                    <textarea value={formData.whatIssues} onChange={(e) => setFormData({ ...formData, whatIssues: e.target.value })} placeholder="Type..." className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all min-h-[120px] resize-none text-sm" />
                                    <p className="text-[10px] text-gray-400 text-right font-bold tracking-tight">Maximum 500 Words</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <p className="text-lg font-bold text-gray-700">How likely are you to recommend Lokachakra?</p>
                                <div className="flex flex-wrap gap-2 md:gap-3">
                                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                        <button
                                            key={num}
                                            onClick={() => setNps(num)}
                                            className={cn(
                                                "w-10 h-10 md:w-12 md:h-12 rounded-full border-2 font-black text-sm md:text-lg transition-all flex items-center justify-center",
                                                nps === num ? "bg-[#0047ff] border-[#0047ff] text-white shadow-xl scale-110" : "bg-white border-gray-100 text-gray-400 hover:border-blue-200 hover:bg-blue-50"
                                            )}
                                        >
                                            {num}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Collapsible Sections */}
                        <div className="mt-16 space-y-6">
                            {/* Part 1 */}
                            <div className={cn("border-2 rounded-[20px] overflow-hidden transition-all duration-300", isPart1Open ? "border-[#0047ff] shadow-xl shadow-blue-500/5" : "border-gray-50 hover:border-gray-100")}>
                                <button onClick={() => setIsPart1Open(!isPart1Open)} className="w-full p-6 text-left flex items-center justify-between bg-white hover:bg-gray-50/50 transition-colors">
                                    <span className="text-lg font-black text-[#1a1a1a]">Part 1: What Do You Think of Lokachakra?</span>
                                    <div className={cn("w-10 h-10 border-2 border-gray-100 rounded-xl flex items-center justify-center transition-transform duration-300", isPart1Open ? "rotate-180 bg-blue-50 border-blue-100 text-[#0047ff]" : "text-gray-300")}>
                                        <ChevronDown className="w-6 h-6" />
                                    </div>
                                </button>
                                {isPart1Open && (
                                    <div className="p-8 bg-white border-t border-gray-100 animate-in slide-in-from-top-4 duration-300 space-y-12">
                                        {Part1Questions.map((q) => (
                                            <div key={q.id} className="space-y-4">
                                                <p className="font-bold text-gray-700">{q.question}</p>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {q.options.map((option) => (
                                                        <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                                            <div className="relative w-5 h-5 flex-shrink-0">
                                                                <input
                                                                    type="checkbox"
                                                                    className="peer absolute inset-0 opacity-0 cursor-pointer"
                                                                    checked={(formData[q.id as keyof typeof formData] as string[]).includes(option)}
                                                                    onChange={() => handleToggle(q.id as keyof typeof formData, option)}
                                                                />
                                                                <div className="w-full h-full border-2 border-gray-200 rounded group-hover:border-[#0047ff] transition-colors peer-checked:bg-[#0047ff] peer-checked:border-[#0047ff]"></div>
                                                                <svg className="absolute inset-0 m-auto w-3 h-3 text-white scale-0 peer-checked:scale-100 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-sm font-bold text-gray-500 group-hover:text-gray-700 transition-colors tracking-tight">
                                                                {option}
                                                            </span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Part 2 */}
                            <div className={cn("border-2 rounded-[20px] overflow-hidden transition-all duration-300", isPart2Open ? "border-[#0047ff] shadow-xl shadow-blue-500/5 shadow-blue-500/5 shadow-blue-500/5 rotate-0" : "border-gray-50 hover:border-gray-100")}>
                                <button onClick={() => setIsPart2Open(!isPart2Open)} className="w-full p-6 text-left flex items-center justify-between bg-white hover:bg-gray-50/50 transition-colors">
                                    <span className="text-lg font-black text-[#1a1a1a]">Part 2: What Do You Want or Expect from Lokachakra? (Student Segment)</span>
                                    <div className={cn("w-10 h-10 border-2 border-gray-100 rounded-xl flex items-center justify-center transition-transform duration-300", isPart2Open ? "rotate-180 bg-blue-50 border-blue-100 text-[#0047ff]" : "text-gray-300")}>
                                        <ChevronDown className="w-6 h-6" />
                                    </div>
                                </button>
                                {isPart2Open && (
                                    <div className="p-8 bg-white border-t border-gray-100 animate-in slide-in-from-top-4 duration-300 space-y-12">
                                        {Part2Questions.map((q) => (
                                            <div key={q.id} className="space-y-4">
                                                <p className="font-bold text-gray-700">{q.question}</p>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {q.options.map((option) => (
                                                        <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                                            <div className="relative w-5 h-5 flex-shrink-0">
                                                                <input
                                                                    type="checkbox"
                                                                    className="peer absolute inset-0 opacity-0 cursor-pointer"
                                                                    checked={(formData[q.id as keyof typeof formData] as string[]).includes(option)}
                                                                    onChange={() => handleToggle(q.id as keyof typeof formData, option)}
                                                                />
                                                                <div className="w-full h-full border-2 border-gray-200 rounded group-hover:border-[#0047ff] transition-colors peer-checked:bg-[#0047ff] peer-checked:border-[#0047ff]"></div>
                                                                <svg className="absolute inset-0 m-auto w-3 h-3 text-white scale-0 peer-checked:scale-100 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-sm font-bold text-gray-500 group-hover:text-gray-700 transition-colors tracking-tight">
                                                                {option}
                                                            </span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Privacy Consent */}
                        <div className="mt-12 flex items-center gap-3 border-t pt-12">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative w-5 h-5 flex-shrink-0">
                                    <input type="checkbox" className="peer absolute inset-0 opacity-0 cursor-pointer" />
                                    <div className="w-full h-full border-2 border-gray-200 rounded group-hover:border-[#0047ff] transition-colors peer-checked:bg-[#0047ff] peer-checked:border-[#0047ff]"></div>
                                    <svg className="absolute inset-0 m-auto w-3 h-3 text-white scale-0 peer-checked:scale-100 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-sm font-bold text-gray-500">I consent to Lokachakra storing and processing my responses in accordance with the <span className="text-[#0047ff] underline">Privacy Policy</span>.</span>
                            </label>
                        </div>
                    </div>
                </Container>
            </section>
        </Layout>
    );
}
