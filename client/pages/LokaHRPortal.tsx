import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { Shield, Edit, Trash2, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function LokaHRPortal() {
    const infoStr = localStorage.getItem("managerInfo");
    const user = infoStr ? JSON.parse(infoStr) : { name: "LokaHR Admin", email: "" };

    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const activeTab = queryParams.get("tab") || "jobs";

    const [data, setData] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState<any>(null);

    const fetchData = async () => {
        setIsLoading(true);
        let endpoint = "";
        if (activeTab === "jobs") endpoint = "/api/jobs";
        else if (activeTab === "rtw") endpoint = "/api/registrations/rtw";
        else if (activeTab === "hackathons") endpoint = "/api/hackathons";

        try {
            const token = localStorage.getItem("managerToken");
            const res = await fetch(`http://localhost:8080${endpoint}`, {
                headers: {
                    "Content-Type": "application/json",
                    "x-user-role": "lokaHR",
                    ...(token ? { "Authorization": `Bearer ${token}` } : {})
                }
            });
            const json = await res.json();
            if (json && json.data) setData(json.data);
            else if (Array.isArray(json)) setData(json);
            else if (json && Array.isArray(json.data)) setData(json.data);
            else {
                const arrayVal = Object.values(json).find(val => Array.isArray(val));
                setData(arrayVal ? (arrayVal as any[]) : (Object.keys(json).length > 0 ? [json] : []));
            }
        } catch (err) {
            console.error("Error fetching data:", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const handleDeleteJob = async (jobId: string) => {
        if (!window.confirm("Are you sure you want to delete this job?")) return;
        try {
            const token = localStorage.getItem("managerToken");
            const res = await fetch(`http://localhost:8080/api/jobs/${jobId}`, {
                method: "DELETE",
                headers: {
                    "x-user-role": "lokaHR",
                    ...(token ? { "Authorization": `Bearer ${token}` } : {})
                }
            });
            if (res.ok) {
                setData(data.filter(j => j._id !== jobId));
            } else {
                alert("Failed to delete job.");
            }
        } catch (err) {
            console.error("Error deleting job", err);
        }
    };

    const handleSaveEdit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("managerToken");
            const res = await fetch(`http://localhost:8080/api/jobs/${editingJob._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "x-user-role": "lokaHR",
                    ...(token ? { "Authorization": `Bearer ${token}` } : {})
                },
                body: JSON.stringify(editingJob)
            });
            if (res.ok) {
                setIsEditModalOpen(false);
                fetchData();
            } else {
                alert("Failed to update job.");
            }
        } catch (err) {
            console.error("Error editing job", err);
        }
    };

    const handleTabChange = (tab: string) => {
        navigate(`/lokahr-portal?tab=${tab}`);
    };

    return (
        <Layout>
            <div className="min-h-[calc(100vh-100px)] bg-gray-50 py-12">
                <Container>
                    <div className="mb-8 flex items-center gap-3">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex justify-center items-center">
                            <Shield className="w-6 h-6 text-red-600" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-[#1a1a1a]">LokaHR Portal</h1>
                            <p className="text-gray-500 font-medium mt-1">Manage applications, registrations, and jobs.</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-8">
                        <button onClick={() => handleTabChange("jobs")} className={cn("px-6 py-3 rounded-xl font-bold transition-all", activeTab === "jobs" ? "bg-[#0047ff] text-white shadow-lg" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-100")}>
                            Job Applications
                        </button>
                        <button onClick={() => handleTabChange("rtw")} className={cn("px-6 py-3 rounded-xl font-bold transition-all", activeTab === "rtw" ? "bg-[#0047ff] text-white shadow-lg" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-100")}>
                            RTW Registrations
                        </button>
                        <button onClick={() => handleTabChange("hackathons")} className={cn("px-6 py-3 rounded-xl font-bold transition-all", activeTab === "hackathons" ? "bg-[#0047ff] text-white shadow-lg" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-100")}>
                            Hackathons Registrations
                        </button>
                    </div>

                    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 overflow-x-auto">
                        {isLoading ? (
                            <p className="text-gray-500 font-bold animate-pulse text-center py-8">Loading data...</p>
                        ) : data.length === 0 ? (
                            <p className="text-gray-500 font-bold text-center py-8">No records found for this category.</p>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-gray-100">
                                        {Object.keys(data[0] || {})
                                            .filter(key => !['_id', '__v', 'password', 'postedBy'].includes(key))
                                            .slice(0, 5)
                                            .map(key => (
                                                <th key={key} className="py-4 px-4 font-black text-gray-700 capitalize whitespace-nowrap">
                                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                                </th>
                                            ))}
                                        {activeTab === "jobs" && <th className="py-4 px-4 font-black text-gray-700 text-right sticky right-0 bg-white">Actions</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((row, idx) => (
                                        <tr key={row._id || idx} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                            {Object.keys(data[0] || {})
                                                .filter(key => !['_id', '__v', 'password', 'postedBy'].includes(key))
                                                .slice(0, 5)
                                                .map(key => (
                                                    <td key={key} className="py-4 px-4 text-gray-600 text-sm max-w-[250px] truncate">
                                                        {row[key] !== null && typeof row[key] === 'object' ? JSON.stringify(row[key]) : String(row[key] ?? '')}
                                                    </td>
                                                ))}
                                            {activeTab === "jobs" && (
                                                <td className="py-4 px-4 text-right sticky right-0 bg-white group-hover:bg-gray-50 transition-colors">
                                                    <button onClick={() => { setEditingJob(row); setIsEditModalOpen(true); }} className="text-[#0047ff] font-bold text-sm hover:underline mr-4">Edit</button>
                                                    <button onClick={() => handleDeleteJob(row._id)} className="text-red-600 font-bold text-sm hover:underline">Delete</button>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </Container>
            </div>

            {/* Edit Job Modal */}
            {isEditModalOpen && editingJob && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-[32px] p-8 max-w-md w-full relative shadow-2xl animate-in zoom-in-95 duration-200">
                        <button onClick={() => setIsEditModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full">
                            <X className="w-5 h-5" />
                        </button>
                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                            <Edit className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-black text-[#1a1a1a] mb-6">Edit Job</h2>
                        <form onSubmit={handleSaveEdit} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Job Title</label>
                                <input required type="text" value={editingJob.title || ''} onChange={e => setEditingJob({ ...editingJob, title: e.target.value })} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Experience</label>
                                <input required type="text" value={editingJob.experience || ''} onChange={e => setEditingJob({ ...editingJob, experience: e.target.value })} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Location</label>
                                <input required type="text" value={editingJob.location || ''} onChange={e => setEditingJob({ ...editingJob, location: e.target.value })} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" />
                            </div>
                            <button type="submit" className="w-full mt-6 py-4 bg-[#0047ff] text-white font-black text-lg rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95">Save Changes</button>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}
