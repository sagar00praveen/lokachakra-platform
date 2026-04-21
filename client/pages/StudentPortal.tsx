import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { User, BookOpen, Target, Award, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function StudentPortal() {
    const studentInfoStr = localStorage.getItem("managerInfo");
    const student = studentInfoStr ? JSON.parse(studentInfoStr) : { name: "Student", email: "" };
    const navigate = useNavigate();

    const [isProfileComplete, setIsProfileComplete] = useState<boolean | null>(null);
    const [profileForm, setProfileForm] = useState({
        name: student.name || "",
        age: "",
        address: "",
        phoneNumber: ""
    });

    useEffect(() => {
        const checkProfile = async () => {
            if (!student.email) return;
            try {
                const res = await fetch(`http://localhost:8080/api/student-details/${student.email}`);
                if (res.status === 404) {
                    setIsProfileComplete(false);
                } else if (res.ok) {
                    setIsProfileComplete(true);
                    const json = await res.json();
                    if (json.data && json.data.name && !student.name) {
                        // Retroactively update managerInfo name if missing locally
                        const updated = { ...student, name: json.data.name };
                        localStorage.setItem("managerInfo", JSON.stringify(updated));
                    }
                } else {
                    setIsProfileComplete(true); // Fallback so we don't accidentally block valid users
                }
            } catch (err) {
                console.error("Error fetching profile", err);
                setIsProfileComplete(true);
            }
        };
        checkProfile();
    }, [student.email]);

    const handleCompleteProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:8080/api/student-details`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: student.email, ...profileForm })
            });
            if (res.ok) {
                setIsProfileComplete(true);
                const updated = { ...student, name: profileForm.name };
                localStorage.setItem("managerInfo", JSON.stringify(updated));
            }
        } catch (err) {
            console.error("Error saving profile", err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("managerToken");
        localStorage.removeItem("managerInfo");
        navigate("/manager-login");
    };

    if (isProfileComplete === null) {
        return (
            <Layout>
                <div className="py-20 text-center font-bold text-gray-500">Loading portal...</div>
            </Layout>
        );
    }

    if (isProfileComplete === false) {
        return (
            <Layout>
                <div className="min-h-[calc(100vh-100px)] bg-gray-50 py-12">
                    <Container>
                        <div className="max-w-2xl mx-auto bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                                <User className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-black text-[#1a1a1a] mb-2">Complete Your Profile</h2>
                            <p className="text-gray-500 font-medium mb-8">Welcome! Please provide your details to continue using the student portal.</p>
                            <form onSubmit={handleCompleteProfile} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Full Name*</label>
                                    <input required type="text" value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" placeholder="Enter your full name" />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Age*</label>
                                        <input required type="number" value={profileForm.age} onChange={e => setProfileForm({ ...profileForm, age: e.target.value })} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" placeholder="E.g. 20" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Phone Number*</label>
                                        <input required type="tel" value={profileForm.phoneNumber} onChange={e => setProfileForm({ ...profileForm, phoneNumber: e.target.value })} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" placeholder="E.g. 9876543210" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Address*</label>
                                    <textarea required value={profileForm.address} onChange={e => setProfileForm({ ...profileForm, address: e.target.value })} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium min-h-[100px] resize-none" placeholder="Enter your complete address" />
                                </div>
                                <button type="submit" className="w-full py-4 bg-[#0047ff] text-white font-black text-lg rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 active:scale-95">Save Profile Details</button>
                            </form>
                        </div>
                    </Container>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="min-h-screen bg-gray-50 py-12">
                <Container>
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Sidebar Profile */}
                        <div className="w-full md:w-1/3">
                            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                    <User className="w-10 h-10 text-blue-600" />
                                </div>
                                <h2 className="text-2xl font-black text-[#1a1a1a]">{student.name || "Student"}</h2>
                                <p className="text-gray-500 font-medium mb-6">{student.email}</p>
                                <div className="w-full h-[1px] bg-gray-100 mb-6"></div>
                                <div className="w-full space-y-3 text-left">
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Role</div>
                                    <div className="font-medium text-gray-800 capitalize">{student.role || 'Student'}</div>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="w-full mt-6 py-3 rounded-xl border-2 border-red-50 text-red-600 font-bold hover:bg-red-50 hover:border-red-100 transition-all flex items-center justify-center gap-2"
                                >
                                    <LogOut className="w-4 h-4" /> Logout
                                </button>
                            </div>
                        </div>

                        {/* Main Content Areas */}
                        <div className="w-full md:w-2/3 space-y-6">
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <Target className="w-5 h-5 text-blue-600" /> My Internships & Jobs
                                </h3>
                                <p className="text-gray-500">You haven't applied to any roles yet.</p>
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <Award className="w-5 h-5 text-indigo-600" /> Hackathons
                                </h3>
                                <p className="text-gray-500">No active hackathon participations.</p>
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <BookOpen className="w-5 h-5 text-green-600" /> LokaRecruitment Framework
                                </h3>
                                <p className="text-gray-500">Track your recruitment framework status here.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}
