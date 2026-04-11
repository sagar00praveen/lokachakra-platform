import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { ApplyJobModal } from "@/components/ApplyJobModal";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";

export default function BrowseJobs() {
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState("");
    const [jobs, setJobs] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/jobs");
                const json = await response.json();
                if (json.success) {
                    setJobs(json.data);
                }
            } catch (error) {
                console.error("Failed to fetch jobs:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const handleApply = (title: string) => {
        setSelectedJob(title);
        setIsApplyModalOpen(true);
    };

    return (
        <Layout>
            {/* Hero Section */}
            <section className="pt-32 pb-24 bg-gradient-to-br from-blue-50 to-white overflow-hidden">
                <Container>
                    <div className="max-w-3xl animate-in fade-in slide-in-from-left duration-700">
                        <h1 className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-6 tracking-tight uppercase">
                            Browse Opportunities
                        </h1>
                        <p className="text-xl text-gray-500 font-medium leading-relaxed">
                            Find your next high-impact role in AI, Web3, and Decentralized Innovation.
                        </p>
                    </div>
                </Container>
            </section>

            {/* Jobs List */}
            <section className="py-20 bg-white">
                <Container>
                    <div className="grid gap-8">
                        {isLoading ? (
                            <div className="text-center py-10 font-bold text-gray-500">Loading jobs...</div>
                        ) : jobs.length === 0 ? (
                            <div className="text-center py-10 font-bold text-gray-500">No jobs available right now.</div>
                        ) : (
                            jobs.map((job) => (
                                <div
                                    key={job._id || job.id}
                                className="group bg-white border-2 border-gray-50 rounded-[32px] p-8 md:p-10 hover:border-blue-600/20 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 flex flex-col md:flex-row md:items-center justify-between gap-8"
                            >
                                <div className="space-y-4">
                                    <div className="flex flex-wrap gap-2">
                                        {job.tags.map((tag: string, i: number) => (
                                            <span key={`${tag}-${i}`} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[12px] font-black uppercase tracking-wider">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl font-black text-[#1a1a1a] group-hover:text-blue-600 transition-colors">
                                        {job.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-6 text-gray-400 font-bold text-sm">
                                        <div className="flex items-center gap-2">
                                            <Briefcase className="w-4 h-4" />
                                            {job.experience}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4" />
                                            {job.location}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            {job.type}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleApply(`${job.title} (${job.experience})`)}
                                    className="bg-[#0047ff] text-white px-8 py-4 rounded-full font-black text-lg shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group/btn"
                                >
                                    Apply Now
                                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                            ))
                        )}
                    </div>
                </Container>
            </section>

            <ApplyJobModal
                isOpen={isApplyModalOpen}
                onClose={() => setIsApplyModalOpen(false)}
                jobTitle={selectedJob}
            />
        </Layout>
    );
}
