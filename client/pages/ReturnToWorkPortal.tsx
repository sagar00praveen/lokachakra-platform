import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { User, Briefcase, FileSignature, Rocket } from "lucide-react";

export default function ReturnToWorkPortal() {
    const infoStr = localStorage.getItem("managerInfo");
    const user = infoStr ? JSON.parse(infoStr) : { name: "RTW Professional", email: "" };

    return (
        <Layout>
            <div className="min-h-screen bg-gray-50 py-12">
                <Container>
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Sidebar Profile */}
                        <div className="w-full md:w-1/3">
                            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                    <User className="w-10 h-10 text-green-600" />
                                </div>
                                <h2 className="text-2xl font-black text-[#1a1a1a]">{user.name || "RTW Professional"}</h2>
                                <p className="text-gray-500 font-medium mb-6">{user.email}</p>
                                <div className="w-full h-[1px] bg-gray-100 mb-6"></div>
                                <div className="w-full space-y-3 text-left">
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Role</div>
                                    <div className="font-medium text-gray-800 capitalize">{user.role || 'ReturnToWork'}</div>
                                </div>
                            </div>
                        </div>

                        {/* Main Content Areas */}
                        <div className="w-full md:w-2/3 space-y-6">
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-blue-600" /> Job Applications
                                </h3>
                                <p className="text-gray-500">Track your return-to-work job applications.</p>
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <FileSignature className="w-5 h-5 text-indigo-600" /> RFA / Bids Placed
                                </h3>
                                <p className="text-gray-500">View your active requests for proposals and bids.</p>
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <Rocket className="w-5 h-5 text-orange-500" /> Tech Leadership Accelerator
                                </h3>
                                <p className="text-gray-500">Access program resources and milestones.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}
