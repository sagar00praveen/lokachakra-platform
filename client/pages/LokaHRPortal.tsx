import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { Shield, Database, Users, MessageSquare } from "lucide-react";

export default function LokaHRPortal() {
    const infoStr = localStorage.getItem("managerInfo");
    const user = infoStr ? JSON.parse(infoStr) : { name: "LokaHR Admin", email: "" };

    return (
        <Layout>
            <div className="min-h-screen bg-gray-50 py-12">
                <Container>
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="w-full md:w-1/3">
                            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4">
                                    <Shield className="w-6 h-6 text-red-500 opacity-20" />
                                </div>
                                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-4">
                                    <Shield className="w-10 h-10 text-red-600" />
                                </div>
                                <h2 className="text-2xl font-black text-[#1a1a1a]">{user.name || "LokaHR Admin"}</h2>
                                <p className="text-gray-500 font-medium mb-6">{user.email}</p>
                                <div className="w-full h-[1px] bg-gray-100 mb-6"></div>
                                <div className="w-full space-y-3 text-left">
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Role Constraints</div>
                                    <div className="font-medium text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
                                        Soft Delete Only (No permanent destruction allowed)
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-2/3 space-y-6">
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <Database className="w-5 h-5 text-blue-600" /> Content Management
                                </h3>
                                <p className="text-gray-500 mb-4">Manage Jobs, Internships, Offer Letters, and Experience Letters.</p>
                                <div className="flex gap-4">
                                    <button className="px-6 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">Manage Jobs</button>
                                    <button className="px-6 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">News Updates</button>
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <Users className="w-5 h-5 text-indigo-600" /> User Management
                                </h3>
                                <p className="text-gray-500 mb-4">Manage approvals and users (soft-delete capabilities only).</p>
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5 text-green-600" /> Feedback & Forms
                                </h3>
                                <p className="text-gray-500">View submitted feedback and form responses securely.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}
