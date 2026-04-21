import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { Link } from "react-router-dom";
import { User, Mail, Briefcase, Award, ArrowRight } from "lucide-react";

export default function ReturnToWorkPortal() {
    const [userInfo, setUserInfo] = useState<any>(null);

    useEffect(() => {
        const storedInfo = localStorage.getItem("managerInfo");
        if (storedInfo) {
            try {
                setUserInfo(JSON.parse(storedInfo));
            } catch (e) {
                console.error("Failed to parse user info");
            }
        }
        document.title = "Return to Work Portal | Lokachakra";
    }, []);

    return (
        <Layout>
            <div className="min-h-[calc(100vh-100px)] bg-gray-50 py-12">
                <Container>
                    <div className="mb-8">
                        <h1 className="text-3xl font-black text-[#1a1a1a]">
                            Welcome Back, {userInfo?.fullName || 'User'}!
                        </h1>
                        <p className="text-gray-500 font-medium mt-2">
                            Manage your Return to Work profile and discover active opportunities.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* User Profile Card */}
                        <div className="md:col-span-1">
                            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
                                <div className="w-24 h-24 bg-blue-100 text-[#0047ff] rounded-full flex items-center justify-center mx-auto mb-6">
                                    <User className="w-10 h-10" />
                                </div>
                                <h2 className="text-xl font-black text-center text-[#1a1a1a] mb-6">
                                    {userInfo?.fullName || 'Profile'}
                                </h2>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-sm">
                                        <Mail className="w-5 h-5 text-gray-400" />
                                        <span className="text-gray-600 font-medium">{userInfo?.email || 'N/A'}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <Briefcase className="w-5 h-5 text-gray-400" />
                                        <span className="text-gray-600 font-medium capitalize">
                                            {userInfo?.role === 'returnToWork' ? 'Return to Work Candidate' : userInfo?.role}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Available Platform Actions */}
                        <div className="md:col-span-2 space-y-8">
                            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-4">Your Career Journey</h3>
                                <p className="text-gray-500 font-medium mb-6">
                                    You are enrolled in the Lokachakra Return to Work initiative. Start applying for jobs tailored to your skills right now.
                                </p>

                                <div className="border-2 border-gray-50 rounded-2xl p-6 hover:border-blue-100 transition-colors bg-gray-50/30">
                                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-[#0047ff]">
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-bold text-[#1a1a1a] mb-2">Apply for Jobs</h4>
                                    <p className="text-sm text-gray-500 mb-4">Browse available open positions, startups looking for contributors, and submit your applications directly.</p>
                                    <Link to="/browse-jobs" className="text-[#0047ff] font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all inline-flex w-fit">
                                        Browse Jobs <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}