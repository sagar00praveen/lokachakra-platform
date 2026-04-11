import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { User, Briefcase, FileSignature, Users, MapPin, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";

export default function StartupPortal() {
    const infoStr = localStorage.getItem("managerInfo");
    const user = infoStr ? JSON.parse(infoStr) : { name: "Startup Founder", email: "", id: "" };

    const [jobs, setJobs] = useState<any[]>([]);
    const [rfps, setRfps] = useState<any[]>([]);
    const [isLoadingJobs, setIsLoadingJobs] = useState(true);
    const [isLoadingRfps, setIsLoadingRfps] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
             if (!user.id) {
                 setIsLoadingJobs(false);
                 setIsLoadingRfps(false);
                 return;
             }
             try {
                // Fetch Jobs
                const jobsRes = await fetch(`http://localhost:8080/api/jobs?postedBy=${user.id}`);
                const jobsJson = await jobsRes.json();
                if (jobsJson.success) setJobs(jobsJson.data);
             } catch(err) {
                 console.error("Error fetching jobs", err);
             } finally { setIsLoadingJobs(false); }

             try {
                // Fetch RFPs
                const rfpRes = await fetch(`http://localhost:8080/api/rfp?postedBy=${user.id}`);
                const rfpJson = await rfpRes.json();
                if (rfpJson.success) setRfps(rfpJson.data);
             } catch(err) {
                 console.error("Error fetching rfps", err);
             } finally { setIsLoadingRfps(false); }
        };
        fetchDashboardData();
    }, [user.id]);


    return (
        <Layout>
            <div className="min-h-screen bg-gray-50 py-12">
                <Container>
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="w-full md:w-1/3">
                            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                                    <User className="w-10 h-10 text-purple-600" />
                                </div>
                                <h2 className="text-2xl font-black text-[#1a1a1a]">{user.name || "Founder"}</h2>
                                <p className="text-gray-500 font-medium mb-6">{user.email}</p>
                                <div className="w-full h-[1px] bg-gray-100 mb-6"></div>
                                <div className="w-full space-y-3 text-left">
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Role</div>
                                    <div className="font-medium text-gray-800 capitalize">{user.role || 'Startup'}</div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-2/3 space-y-6">
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-black text-[#1a1a1a] flex items-center gap-2">
                                        <Briefcase className="w-5 h-5 text-purple-600" /> Jobs Posted
                                    </h3>
                                    <Link to="/post-a-job" className="text-sm font-bold text-blue-600 border border-blue-100 px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors">
                                        Post New Job
                                    </Link>
                                </div>
                                {isLoadingJobs ? (
                                    <p className="text-gray-500 font-medium">Loading your job posts...</p>
                                ) : jobs.length === 0 ? (
                                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center">
                                        <p className="text-gray-600 font-bold">You haven't posted any jobs yet.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {jobs.map((job) => (
                                            <div key={job._id} className="border border-gray-100 p-5 rounded-2xl flex justify-between items-center hover:shadow-md transition-shadow">
                                                <div>
                                                    <h4 className="font-black text-lg text-gray-900">{job.title}</h4>
                                                    <div className="flex gap-4 text-sm text-gray-500 font-medium mt-1">
                                                        <span className="flex items-center gap-1"><Briefcase className="w-4 h-4"/> {job.experience}</span>
                                                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4"/> {job.location}</span>
                                                    </div>
                                                </div>
                                                <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs">Active</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-black text-[#1a1a1a] flex items-center gap-2">
                                        <FileSignature className="w-5 h-5 text-indigo-600" /> RFA Bids
                                    </h3>
                                    <Link to="/rfp-bids" className="text-sm font-bold text-blue-600 border border-blue-100 px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors">
                                        Browse / Post
                                    </Link>
                                </div>
                                {isLoadingRfps ? (
                                    <p className="text-gray-500 font-medium">Loading your RFPs...</p>
                                ) : rfps.length === 0 ? (
                                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center">
                                        <p className="text-gray-600 font-bold">No active bids.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {rfps.map((rfp) => (
                                            <div key={rfp._id} className="border border-gray-100 p-5 rounded-2xl flex justify-between items-center hover:shadow-md transition-shadow">
                                                <div>
                                                    <h4 className="font-black text-lg text-gray-900">{rfp.title}</h4>
                                                    <div className="flex gap-4 text-sm text-gray-500 font-medium mt-1">
                                                        <span className="flex items-center gap-1"><DollarSign className="w-4 h-4"/> {rfp.budgetRange}</span>
                                                    </div>
                                                </div>
                                                <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs">Open</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                                <h3 className="text-xl font-black text-[#1a1a1a] mb-6 flex items-center gap-2">
                                    <Users className="w-5 h-5 text-orange-500" /> Startup Collaboration
                                </h3>
                                <p className="text-gray-500">Connect with ecosystem partners.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}
