import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { useParams } from "react-router-dom";
import { Database } from "lucide-react";

export default function AdminPortal() {
    // Retrieves the active collection from the dynamic URL route (e.g. /admin/users)
    const { collection } = useParams<{ collection: string }>();
    const [data, setData] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // If the collection is 'managers', show 'Users' as the title to match the nav bar
    const collectionTitle = collection === "managers"
        ? "Users"
        : collection ? collection.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Dashboard';

    useEffect(() => {
        if (!collection) return;
        setIsLoading(true);

        // Determine endpoint based on collection URL param
        let endpoint = "";
        switch (collection) {
            case "managers": endpoint = "/api/managers"; break;
            case "registrations-ecosystem": endpoint = "/api/registrations/ecosystem"; break;
            case "registrations-rtw": endpoint = "/api/registrations/rtw"; break;
            case "jobs": endpoint = "/api/jobs"; break;
            case "hackathons": endpoint = "/api/hackathons"; break;
            case "rfps": endpoint = "/api/rfp"; break;
            case "contact": endpoint = "/api/contact"; break;
            default: endpoint = "";
        }

        if (endpoint) {
            const token = localStorage.getItem("managerToken");
            fetch(`http://localhost:8080${endpoint}`, {
                headers: {
                    "Content-Type": "application/json",
                    "x-user-role": "admin", // Explicit role injection for middleware
                    ...(token ? { "Authorization": `Bearer ${token}` } : {})
                }
            })
                .then(async res => {
                    if (!res.ok) {
                        console.error("API error status:", res.status);
                    }
                    const contentType = res.headers.get("content-type");
                    if (contentType && contentType.includes("application/json")) {
                        return res.json();
                    }
                    return null;
                })
                .then(json => {
                    if (!json) return setData([]);

                    if (Array.isArray(json)) setData(json);
                    else if (json.data && Array.isArray(json.data)) setData(json.data);
                    else {
                        const arrayVal = Object.values(json).find(val => Array.isArray(val));
                        setData(arrayVal ? (arrayVal as any[]) : (Object.keys(json).length > 0 ? [json] : []));
                    }
                })
                .catch(err => console.error("Error fetching admin data:", err))
                .finally(() => setIsLoading(false));
        } else {
            setIsLoading(false);
        }
    }, [collection]);

    return (
        <Layout>
            <div className="min-h-[calc(100vh-100px)] bg-gray-50 py-12">
                <Container>
                    <div className="mb-8 flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex justify-center items-center">
                            <Database className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-[#1a1a1a]">Admin Portal: {collectionTitle}</h1>
                            <p className="text-gray-500 font-medium mt-1">Manage database records directly from this interface.</p>
                        </div>
                    </div>

                    {!collection ? (
                        <div className="bg-white rounded-[32px] p-12 text-center shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-400">Please select a collection from the navigation bar.</h2>
                        </div>
                    ) : (
                        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 overflow-x-auto">
                            {isLoading ? (
                                <p className="text-gray-500 font-bold animate-pulse text-center py-8">Loading collection data...</p>
                            ) : data.length === 0 ? (
                                <p className="text-gray-500 font-bold text-center py-8">No records found for {collectionTitle}.</p>
                            ) : (
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b-2 border-gray-100">
                                            {Object.keys(data[0] || {})
                                                .filter(key => !['_id', '__v'].includes(key))
                                                .slice(0, 5) // Limit columns for preview readability
                                                .map(key => (
                                                    <th key={key} className="py-4 px-4 font-black text-gray-700 capitalize whitespace-nowrap">
                                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                                    </th>
                                                ))}
                                            <th className="py-4 px-4 font-black text-gray-700 text-right sticky right-0 bg-white">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map((row, idx) => (
                                            <tr key={row._id || idx} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                                {Object.keys(data[0] || {})
                                                    .filter(key => !['_id', '__v'].includes(key))
                                                    .slice(0, 5)
                                                    .map(key => (
                                                        <td key={key} className="py-4 px-4 text-gray-600 text-sm max-w-[250px] truncate">
                                                            {row[key] !== null && typeof row[key] === 'object' ? JSON.stringify(row[key]) : String(row[key] ?? '')}
                                                        </td>
                                                    ))}
                                                <td className="py-4 px-4 text-right sticky right-0 bg-white group-hover:bg-gray-50 transition-colors">
                                                    <button className="text-[#0047ff] font-bold text-sm hover:underline mr-4">Edit</button>
                                                    <button className="text-red-600 font-bold text-sm hover:underline">Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </Container>
            </div>
        </Layout>
    );
}