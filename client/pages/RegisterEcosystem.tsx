import { useNavigate } from "react-router-dom";
import { X, ChevronDown, Download, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function RegisterEcosystem() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        countryCode: "+91",
        phone: "",
        linkedin: "",
        experience: "",
        summary: "",
        background: "",
        roleSeeking: "",
        hybridPreference: "",
        tracks: [] as string[],

        // Step 1 Defaults
        state: "Madhya Pradesh",
        city: "Indore",
        country: "India",

        // Step 2
        contributeLive: "Yes",
        availableFrom: "",
        availableTo: "",
        timeFrom: "",
        timeTo: "",
        format: "",
        howHeard: "",
        exactSource: "",
        driveLink: ""
    });

    const tracksOptions = [
        "AI / ML / GenAI",
        "Agentic Systems",
        "Business Strategy / Product Innovation",
        "Small Language Models (SLMs)",
        "Blockchain / Web3 / Smart Contracts",
        "UX / Interaction Design",
        "Multi-modal AI & Prompt Engineering",
        "Decentralized Database / Storage",
        "Not Sure Yet"
    ];

    const handleTrackChange = (track: string) => {
        setFormData(prev => ({
            ...prev,
            tracks: prev.tracks.includes(track)
                ? prev.tracks.filter(t => t !== track)
                : [...prev.tracks, track]
        }));
    };

    const handleReset = () => {
        setFormData({
            fullName: "",
            email: "",
            countryCode: "+91",
            phone: "",
            linkedin: "",
            experience: "",
            summary: "",
            background: "",
            roleSeeking: "",
            hybridPreference: "",
            tracks: [],
            state: "Madhya Pradesh",
            city: "Indore",
            country: "India",
            contributeLive: "Yes",
            availableFrom: "",
            availableTo: "",
            timeFrom: "",
            timeTo: "",
            format: "",
            howHeard: "",
            exactSource: "",
            driveLink: ""
        });
        setCurrentStep(1);
        setIsSubmitted(false);
    };

    return (
        <div className="min-h-screen bg-[#0047ff]/90 backdrop-blur-md flex items-center justify-center py-12 px-4 relative overflow-hidden font-sans">
            {/* Background Image Placeholder */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <img src="/images/return-to-work-bg.png" alt="" className="w-full h-full object-cover" />
            </div>

            {/* Modal Container */}
            <div className="bg-white w-full max-w-[1000px] rounded-[40px] shadow-2xl overflow-hidden relative p-8 md:p-12 z-10 transition-all duration-500">
                {/* Close Button */}
                <button
                    title="Close"
                    onClick={() => navigate(-1)}
                    className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors z-20"
                >
                    <X className="w-8 h-8" />
                </button>

                {!isSubmitted ? (
                    <>
                        <h1 className="text-3xl md:text-4xl font-black text-[#1a1a1a] text-center mb-12 uppercase tracking-tight">Alpha Waitlist Registration</h1>

                        <form className="space-y-12" onSubmit={async (e) => {
                            e.preventDefault();
                            if (currentStep === 1) {
                                setCurrentStep(2);
                                return;
                            }

                            try {
                                console.log("🚀 Submitting Ecosystem form...", formData);
                                const response = await fetch("http://localhost:8080/api/registrations/ecosystem", {
                                    method: "POST",
                                    headers: {
                                        "Content-Type": "application/json",
                                    },
                                    body: JSON.stringify(formData),
                                });

                                if (response.ok) {
                                    setIsSubmitted(true);
                                } else {
                                    const errorData = await response.json();
                                    alert(`Failed to submit: ${errorData.message || "Unknown error"}`);
                                }
                            } catch (error) {
                                console.error("Error submitting form:", error);
                                alert("Something went wrong. Please try again.");
                            }
                        }}>
                            {currentStep === 1 ? (
                                <>
                                    {/* Section 1: Professional Information */}
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-[#1a1a1a]">Professional Information</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Full Name*</label>
                                                <input
                                                    type="text"
                                                    value={formData.fullName}
                                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                    placeholder="Enter Your Name"
                                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Email ID*</label>
                                                <input
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    placeholder="Enter Email ID"
                                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">What's App / Contact Number*</label>
                                                <div className="flex gap-2">
                                                    <div className="relative shrink-0">
                                                        <select
                                                            title="Country Code"
                                                            value={formData.countryCode}
                                                            onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                                                            className="appearance-none bg-white border-2 border-gray-100 rounded-xl px-4 py-3 pr-8 font-bold text-sm outline-none focus:border-[#0047ff]"
                                                        >
                                                            <option value="+91">+91</option>
                                                            <option value="+1">+1</option>
                                                            <option value="+44">+44</option>
                                                        </select>
                                                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                    </div>
                                                    <input
                                                        type="tel"
                                                        value={formData.phone}
                                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                        placeholder="7400074000"
                                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">City*</label>
                                                <div className="relative">
                                                    <select
                                                        title="City"
                                                        value={formData.city}
                                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                        className="w-full appearance-none bg-white border-2 border-gray-100 rounded-xl px-4 py-3 pr-8 font-bold text-sm outline-none focus:border-[#0047ff]"
                                                    >
                                                        <option value="Indore">Indore</option>
                                                        <option value="Bhopal">Bhopal</option>
                                                        <option value="Hyderabad">Hyderabad</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">State*</label>
                                                <div className="relative">
                                                    <select
                                                        title="State"
                                                        value={formData.state}
                                                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                                        className="w-full appearance-none bg-white border-2 border-gray-100 rounded-xl px-4 py-3 pr-8 font-bold text-sm outline-none focus:border-[#0047ff]"
                                                    >
                                                        <option value="Madhya Pradesh">Madhya Pradesh</option>
                                                        <option value="Telangana">Telangana</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Country*</label>
                                                <div className="relative">
                                                    <select
                                                        title="Country"
                                                        value={formData.country}
                                                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                                        className="w-full appearance-none bg-white border-2 border-gray-100 rounded-xl px-4 py-3 pr-8 font-bold text-sm outline-none focus:border-[#0047ff]"
                                                    >
                                                        <option value="India">India</option>
                                                        <option value="USA">USA</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Your LinkedIn Profile (Optional)</label>
                                                <input
                                                    type="text"
                                                    value={formData.linkedin}
                                                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                                                    placeholder="https://www.linkedin.com/in/..."
                                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 2: Professional Work Experience */}
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-[#1a1a1a]">Your Professional Work Experience</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Years of Experience*</label>
                                                <div className="relative">
                                                    <select
                                                        title="Years of Experience"
                                                        value={formData.experience}
                                                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                                        className="w-full appearance-none bg-white border-2 border-gray-100 rounded-xl px-5 py-3 pr-10 font-bold text-sm outline-none focus:border-[#0047ff]"
                                                    >
                                                        <option value="">Experience</option>
                                                        <option value="0-2 Years">0-2 Years</option>
                                                        <option value="2-5 Years">2-5 Years</option>
                                                        <option value="5-10 Years">5-10 Years</option>
                                                        <option value="10+ Years">10+ Years</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Resume / Documentation Link*</label>
                                                <div className="relative">
                                                    <input
                                                        type="url"
                                                        value={formData.driveLink}
                                                        onChange={(e) => setFormData({ ...formData, driveLink: e.target.value })}
                                                        placeholder="Paste Google Drive or LinkedIn Link"
                                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all text-sm"
                                                    />
                                                </div>
                                                <p className="text-[10px] text-gray-400 mt-1">Please provide a link to your resume or professional profile (e.g., Google Drive, Dropbox, or LinkedIn).</p>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700">Summary of Work Experience*</label>
                                            <textarea
                                                value={formData.summary}
                                                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                                                placeholder="Lorem Ipsum is simply dummy text..."
                                                className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all min-h-[120px] resize-none text-sm leading-relaxed"
                                            />
                                            <p className="text-[10px] text-gray-400 text-right">Maximum 500 Words</p>
                                        </div>
                                    </div>

                                    {/* Section 3: Preferences */}
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-[#1a1a1a]">Preferences</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Your Background / Domain*</label>
                                                <input
                                                    type="text"
                                                    value={formData.background}
                                                    onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                                                    placeholder="Your Background / Domain"
                                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Role You Are Seeking*</label>
                                                <input
                                                    type="text"
                                                    value={formData.roleSeeking}
                                                    onChange={(e) => setFormData({ ...formData, roleSeeking: e.target.value })}
                                                    placeholder="Role You Are Seeking"
                                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Open to Hybrid Roles?*</label>
                                                <div className="relative">
                                                    <select
                                                        title="Hybrid Preference"
                                                        value={formData.hybridPreference}
                                                        onChange={(e) => setFormData({ ...formData, hybridPreference: e.target.value })}
                                                        className="w-full appearance-none bg-white border-2 border-gray-100 rounded-xl px-4 py-3 pr-10 font-bold text-sm outline-none focus:border-[#0047ff]"
                                                    >
                                                        <option value="">Select Your Preference</option>
                                                        <option value="Yes">Yes</option>
                                                        <option value="No">No</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-6 pt-4">
                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Preferred Tracks or Domains</p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
                                                {tracksOptions.map((track) => (
                                                    <label key={track} className="flex items-center gap-3 cursor-pointer group">
                                                        <div className="relative w-5 h-5 flex-shrink-0">
                                                            <input
                                                                type="checkbox"
                                                                className="peer absolute inset-0 opacity-0 cursor-pointer"
                                                                checked={formData.tracks.includes(track)}
                                                                onChange={() => handleTrackChange(track)}
                                                            />
                                                            <div className="w-full h-full border-2 border-gray-200 rounded group-hover:border-[#0047ff] transition-colors peer-checked:bg-[#0047ff] peer-checked:border-[#0047ff]"></div>
                                                            {formData.tracks.includes(track) && (
                                                                <svg className="absolute inset-0 m-auto w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            )}
                                                        </div>
                                                        <span className="text-xs font-bold text-gray-500 group-hover:text-gray-700 transition-colors tracking-tight leading-tight">
                                                            {track}
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* Section 4: Availability */}
                                    <div className="space-y-8">
                                        <h2 className="text-xl font-black text-[#1a1a1a]">Availability</h2>

                                        <div className="space-y-4">
                                            <p className="text-sm font-bold text-gray-700">Are You Interested in Contributing to Live Projects?</p>
                                            <div className="flex gap-8">
                                                {["Yes", "No"].map((option) => (
                                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                                        <div className="relative w-5 h-5">
                                                            <input
                                                                type="radio"
                                                                name="liveProjects"
                                                                className="peer absolute inset-0 opacity-0 cursor-pointer"
                                                                checked={formData.contributeLive === option}
                                                                onChange={() => setFormData({ ...formData, contributeLive: option })}
                                                            />
                                                            <div className="w-full h-full border-2 border-gray-200 rounded-full group-hover:border-[#0047ff] transition-colors peer-checked:border-[#0047ff] peer-checked:bg-[#0047ff]" />
                                                            <div className="absolute inset-0 m-auto w-2 h-2 bg-white rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                                                        </div>
                                                        <span className="text-sm font-bold text-gray-600">{option}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Available From Date*</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        value={formData.availableFrom}
                                                        onChange={(e) => setFormData({ ...formData, availableFrom: e.target.value })}
                                                        placeholder="DD/MM/YY"
                                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 outline-none text-sm font-bold"
                                                    />
                                                    <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Available To Date*</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        value={formData.availableTo}
                                                        onChange={(e) => setFormData({ ...formData, availableTo: e.target.value })}
                                                        placeholder="DD/MM/YY"
                                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 outline-none text-sm font-bold"
                                                    />
                                                    <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Daily From Time*</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        value={formData.timeFrom}
                                                        onChange={(e) => setFormData({ ...formData, timeFrom: e.target.value })}
                                                        placeholder="09:00 AM"
                                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 outline-none text-sm font-bold"
                                                    />
                                                    <Clock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Available To Time*</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        value={formData.timeTo}
                                                        onChange={(e) => setFormData({ ...formData, timeTo: e.target.value })}
                                                        placeholder="06:00 PM"
                                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 outline-none text-sm font-bold"
                                                    />
                                                    <Clock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Preferred Format*</label>
                                                <div className="relative">
                                                    <select
                                                        title="Preferred Format"
                                                        value={formData.format}
                                                        onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                                                        className="w-full appearance-none bg-white border-2 border-gray-100 rounded-xl px-4 py-3 pr-10 font-bold text-sm outline-none focus:border-[#0047ff]"
                                                    >
                                                        <option value="">Select Your Preference</option>
                                                        <option value="Full Time">Full Time</option>
                                                        <option value="Part Time">Part Time</option>
                                                        <option value="Weekends">Weekends</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 5: NDA */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">NDA Confirmation*</label>
                                        <div className="flex items-center gap-3 p-4 bg-blue-50/50 border-2 border-gray-100 rounded-xl">
                                            <input
                                                title="NDA Confirmation"
                                                type="checkbox"
                                                required
                                                className="w-5 h-5 accent-[#0047ff] cursor-pointer"
                                            />
                                            <span className="text-sm font-bold text-gray-600">I have downloaded, signed, and included the NDA in my link above.</span>
                                        </div>
                                    </div>

                                    {/* Section 6: Referral */}
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-[#1a1a1a]">Referral</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">How Did You Hear About Us? *</label>
                                                <input
                                                    type="text"
                                                    value={formData.howHeard}
                                                    onChange={(e) => setFormData({ ...formData, howHeard: e.target.value })}
                                                    placeholder="LinkedIn, WhatsApp, Website, Friend..."
                                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none text-sm font-medium"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Exact Source (Optional)</label>
                                                <input
                                                    type="text"
                                                    value={formData.exactSource}
                                                    onChange={(e) => setFormData({ ...formData, exactSource: e.target.value })}
                                                    placeholder="Specific LinkedIn page, person's name, etc."
                                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#0047ff] outline-none text-sm font-medium"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Form Actions */}
                            <div className="flex flex-wrap justify-center gap-4 pt-8 border-t border-gray-100">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="bg-[#E7ECF3] text-gray-500 px-10 py-3 rounded-full font-bold text-sm hover:bg-gray-200 transition-all w-[140px] shadow-sm"
                                >
                                    Reset
                                </button>
                                <button
                                    type="button"
                                    disabled={currentStep === 1}
                                    onClick={() => setCurrentStep(1)}
                                    className={cn(
                                        "px-10 py-3 rounded-full font-bold text-sm transition-all w-[140px] shadow-sm",
                                        currentStep === 1 ? "bg-gray-100 text-gray-300 cursor-not-allowed" : "bg-[#E7ECF3] text-gray-500 hover:bg-gray-200"
                                    )}
                                >
                                    Back
                                </button>
                                {currentStep === 1 ? (
                                    <button
                                        type="button"
                                        onClick={() => setCurrentStep(2)}
                                        className="bg-[#0047ff] text-white px-12 py-3 rounded-full font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 w-[140px]"
                                    >
                                        Next
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        className="bg-[#0047ff] text-white px-12 py-3 rounded-full font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 w-[140px]"
                                    >
                                        Complete
                                    </button>
                                )}
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="py-20 flex flex-col items-center text-center space-y-8 animate-in zoom-in duration-500">
                        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-12 h-12 text-[#0030D1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] leading-tight max-w-2xl">
                            Congratulations Your Application is Successfully Submitted
                        </h2>
                        <button
                            onClick={() => navigate("/")}
                            className="bg-[#0030D1] text-white px-12 py-4 rounded-full font-black text-lg shadow-2xl shadow-blue-500/40 hover:scale-105 transition-all"
                        >
                            Back to Home
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
