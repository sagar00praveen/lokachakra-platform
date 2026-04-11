import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { User, BookOpen, Target, Award, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function StudentPortal() {
    const studentInfoStr = localStorage.getItem("managerInfo");
    const student = studentInfoStr ? JSON.parse(studentInfoStr) : { name: "Student", email: "" };
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("managerToken");
        localStorage.removeItem("managerInfo");
        navigate("/manager-login");
    };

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
