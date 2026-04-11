import { useState } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { Code, Calendar, MapPin, Link as LinkIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function PostHackathon() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        location: "",
        registrationLink: "",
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

            const res = await fetch("http://localhost:8080/api/hackathons", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                toast.success("Hackathon posted successfully!");
                navigate("/college-portal");
            } else {
                toast.error("Failed to post hackathon");
            }
        } catch (error) {
            console.error("Error posting hackathon:", error);
            toast.error("Network error. Could not post hackathon.");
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
                            <h1 className="text-4xl font-black text-[#1a1a1a] mb-4">Post a Hackathon</h1>
                            <p className="text-lg text-gray-600">Create a new hackathon event for students in the Lokachakra ecosystem.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-2">Hackathon Title</label>
                                <div className="relative">
                                    <Code className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input required type="text" placeholder="e.g. Web3 Innovation Hackathon" className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-2">Description</label>
                                <textarea required placeholder="Describe the themes, rules, and prizes..." className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all min-h-[150px] resize-y" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 ml-2">Event Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input required type="date" className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 ml-2">Location / Format</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input required type="text" placeholder="e.g. Online, Campus Main Hall" className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-2">Registration Link</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input type="url" placeholder="https://..." className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.registrationLink} onChange={(e) => setFormData({ ...formData, registrationLink: e.target.value })} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-2">Tags (comma separated)</label>
                                <input type="text" placeholder="e.g. Web3, AI, Blockchain" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-[#0047ff] outline-none transition-all" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} />
                            </div>

                            <button type="submit" disabled={isSubmitting} className="w-full py-4 rounded-2xl bg-[#0047ff] text-white font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-70 flex items-center justify-center gap-2">
                                {isSubmitting ? "Posting..." : "Post Hackathon"}
                            </button>
                        </form>
                    </div>
                </Container>
            </div>
        </Layout>
    );
}