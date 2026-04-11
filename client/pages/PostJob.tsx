import { useState } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { Briefcase, MapPin, Clock, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function PostJob() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        experience: "",
        location: "",
        type: "Full-time",
        tags: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const managerInfoStr = localStorage.getItem("managerInfo");
            const postedBy = managerInfoStr ? JSON.parse(managerInfoStr).id : undefined;

            const payload = {
                ...formData,
                postedBy,
                tags: formData.tags.split(",").map(t => t.trim()).filter(Boolean)
            };

            const res = await fetch("http://localhost:8080/api/jobs", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                toast.success("Job posted successfully!");
                navigate(-1); // Go back to the dashboard/portal they came from
            } else {
                toast.error("Failed to post job");
            }
        } catch (error) {
            console.error("Error posting job:", error);
            toast.error("Network error. Could not post job.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Layout>
            <div className="min-h-screen bg-gray-50 py-12">
                <Container>
                    <div className="max-w-3xl mx-auto">
                        <div className="mb-10">
                            <h1 className="text-4xl font-black text-[#1a1a1a] mb-4">Post a Job</h1>
                            <p className="text-lg text-gray-600">Publish high-impact roles to find the right talent within our ecosystem.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-2">Job Title</label>
                                <div className="relative">
                                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input required type="text" placeholder="e.g. Senior AI/ML Engineer" className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 ml-2">Experience Level</label>
                                    <div className="relative">
                                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input required type="text" placeholder="e.g. 2-6 Years" className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 ml-2">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input required type="text" placeholder="e.g. Hyderabad / Remote" className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 ml-2">Job Type</label>
                                    <select title="Job Type" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all cursor-pointer bg-white" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Internship">Internship</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 ml-2">Tags (comma separated)</label>
                                    <div className="relative">
                                        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input type="text" placeholder="e.g. Python, PyTorch, LLM" className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            <button type="submit" disabled={isSubmitting} className="w-full py-4 rounded-2xl bg-[#0047ff] text-white font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-70 flex items-center justify-center gap-2">
                                {isSubmitting ? "Publishing..." : "Post Job"}
                            </button>
                        </form>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}
