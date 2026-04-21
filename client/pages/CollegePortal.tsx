import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { Link } from "react-router-dom";
import { Briefcase, Code, Users } from "lucide-react";

export default function CollegePortal() {
    return (
        <Layout>
            <div className="min-h-[calc(100vh-100px)] bg-gray-50 py-12">
                <Container>
                    <h1 className="text-4xl font-black text-[#1a1a1a] mb-4">College Portal</h1>
                    <p className="text-lg text-gray-600 mb-12">Manage your institution's opportunities and engage with students.</p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Link to="/post-a-job" className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                            <div className="w-14 h-14 bg-blue-50 text-[#0047ff] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">Post a Job</h3>
                            <p className="text-gray-500">Publish placement drives, internships, or campus job opportunities.</p>
                        </Link>

                        <Link to="/post-hackathon" className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Code className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">Post a Hackathon</h3>
                            <p className="text-gray-500">Organize and announce coding competitions and tech events.</p>
                        </Link>

                        <Link to="/manage-students" className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Users className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">Manage Students</h3>
                            <p className="text-gray-500">View student profiles and track their applications.</p>
                        </Link>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}