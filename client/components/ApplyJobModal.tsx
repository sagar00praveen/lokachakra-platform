import { useState } from "react";
import { X, Upload, ChevronDown, FileText } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ApplyJobModalProps {
    isOpen: boolean;
    onClose: () => void;
    jobTitle: string;
}

export function ApplyJobModal({ isOpen, onClose, jobTitle }: ApplyJobModalProps) {
    const [formData, setFormData] = useState({
        fullName: "",
        emailId: "",
        phone: "",
        countryCode: "+91",
        state: "",
        city: "",
        country: "",
        totalExperience: "",
        noticePeriod: "",
        currentSalary: "",
        expectedSalary: "",
        portfolioLink: "",
        linkedinProfile: "",
        referralName: "",
        referralEmail: "",
        referralPhone: "",
        referralCountryCode: "+91",
    });

    const [fileName, setFileName] = useState<string | null>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl p-0 overflow-y-auto max-h-[90vh] bg-white rounded-[32px] border-none shadow-2xl">
                <div className="p-8 md:p-12">
                    <DialogHeader className="mb-10 relative">
                        <DialogTitle className="text-[32px] font-black text-[#1a1a1a] mb-2">Apply Job</DialogTitle>
                        <p className="text-lg font-bold text-blue-600/80 leading-snug">
                            {jobTitle}
                        </p>
                    </DialogHeader>

                    <form className="space-y-12">
                        {/* Your Information Section */}
                        <div className="space-y-8">
                            <h3 className="text-xl font-black text-[#1a1a1a]">Your Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Full Name*</label>
                                    <input
                                        type="text"
                                        placeholder="Enter Your Name"
                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Email ID*</label>
                                    <input
                                        type="email"
                                        placeholder="Enter Email ID"
                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">What's App / Contact Number*</label>
                                    <div className="flex gap-3">
                                        <div className="relative shrink-0">
                                            <select className="appearance-none bg-white border-2 border-gray-50 rounded-xl px-4 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600">
                                                <option>+91</option>
                                                <option>+1</option>
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Enter Your Mobile Number"
                                            className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">State*</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600 text-gray-400">
                                            <option>Select State</option>
                                            <option>Telangana</option>
                                            <option>Andhra Pradesh</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">City*</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600 text-gray-400">
                                            <option>Select City</option>
                                            <option>Hyderabad</option>
                                            <option>Vijayawada</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Country*</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600 text-gray-400">
                                            <option>Select Country</option>
                                            <option>India</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Your Work Experience Section */}
                        <div className="space-y-8">
                            <h3 className="text-xl font-black text-[#1a1a1a]">Your Work Experience</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Total Work Experience*</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600 text-gray-400">
                                            <option>Experience</option>
                                            <option>1-2 Years</option>
                                            <option>2-6 Years</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Your Notice Period*</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600 text-gray-400">
                                            <option>Notice Period</option>
                                            <option>Immediate</option>
                                            <option>1 Month</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Current Salary*</label>
                                    <input
                                        type="text"
                                        placeholder="Current Salary"
                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Expected Salary*</label>
                                    <input
                                        type="text"
                                        placeholder="Expected Salary"
                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-8 mt-8">
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Your Portfolio Link (Optional)</label>
                                    <input
                                        type="text"
                                        placeholder="Portfolio Link"
                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Your LinkedIn Profile (Optional)</label>
                                    <input
                                        type="text"
                                        placeholder="LinkedIn Profile"
                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Attached Your Resume*</label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            id="resume-upload"
                                            className="hidden"
                                            onChange={handleFileUpload}
                                            accept=".pdf,.doc,.docx,.txt"
                                        />
                                        <label
                                            htmlFor="resume-upload"
                                            className="w-full flex items-center justify-between px-5 py-4 rounded-xl border-2 border-gray-50 hover:border-blue-200 cursor-pointer transition-all bg-white"
                                        >
                                            <span className={cn("text-sm font-medium", fileName ? "text-gray-900" : "text-gray-400")}>
                                                {fileName || "Attached File"}
                                            </span>
                                            <FileText className="w-5 h-5 text-gray-400" />
                                        </label>
                                    </div>
                                    <p className="text-[10px] font-bold text-gray-400 text-center tracking-tight">
                                        Maximum file size: 10MB. Supported formats: PDF, DOC, DOCX, TXT
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Referral Name (Optional)</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600 text-gray-400">
                                            <option>Experience</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Referral Email (Optional)</label>
                                    <div className="relative">
                                        <select className="w-full appearance-none bg-white border-2 border-gray-50 rounded-xl px-5 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600 text-gray-400">
                                            <option>Notice Period</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[13px] font-bold text-gray-700 ml-1">Referral Mobile Number (Optional)</label>
                                    <div className="flex gap-3">
                                        <div className="relative shrink-0">
                                            <select className="appearance-none bg-white border-2 border-gray-50 rounded-xl px-4 py-4 pr-10 font-bold text-sm outline-none focus:border-blue-600">
                                                <option>+91</option>
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Enter Your Mobile Number"
                                            className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-blue-600 outline-none transition-all text-sm font-medium"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-center gap-4 pt-8 pb-4">
                            <button
                                type="reset"
                                className="px-10 py-3 rounded-full bg-gray-100 text-[#1a1a1a] font-bold text-sm hover:bg-gray-200 transition-all opacity-60"
                            >
                                Reset
                            </button>
                            <button
                                type="submit"
                                className="px-10 py-3 rounded-full bg-gray-100 text-gray-400 font-bold text-sm hover:bg-gray-200 transition-all cursor-not-allowed"
                                disabled
                            >
                                Submit Application
                            </button>
                        </div>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    );
}
