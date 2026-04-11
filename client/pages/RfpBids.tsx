import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { DollarSign, Tag, Calendar, ShieldCheck, ArrowRight } from "lucide-react";

export default function RfpBids() {
    const [bids, setBids] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchBids = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/rfp");
                const json = await response.json();
                if (json.success) {
                    setBids(json.data);
                }
            } catch (error) {
                console.error("Failed to fetch RFP Bids:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchBids();
    }, []);

    return (
        <Layout>
            <section className="pt-32 pb-20 bg-gradient-to-br from-indigo-50 to-white">
                <Container>
                    <h1 className="text-4xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight">RFP Bids</h1>
                    <p className="text-xl text-gray-600 font-medium max-w-3xl mb-12">
                        View and participate in Request for Proposal (RFP) opportunities within the decentralized network.
                    </p>

                    <div className="grid gap-8">
                        {isLoading ? (
                            <div className="text-center py-10 font-bold text-gray-500">Loading open RFPs...</div>
                        ) : bids.length === 0 ? (
                            <div className="text-center py-10 font-bold text-gray-500">No open RFP bids available right now.</div>
                        ) : (
                            bids.map((bid) => (
                                <div key={bid._id} className="bg-white border text-left border-gray-100 rounded-[32px] p-8 hover:shadow-xl transition-shadow flex flex-col md:flex-row justify-between gap-6">
                                    <div className="space-y-4 max-w-2xl">
                                        <div className="flex items-center gap-3">
                                            <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase tracking-wider">
                                                {bid.domain}
                                            </span>
                                            {bid.status === "open" && (
                                                <span className="flex items-center gap-1 text-green-600 text-sm font-bold">
                                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Accepting Bids
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-black text-[#1a1a1a] leading-tight">
                                            {bid.title}
                                        </h3>
                                        <p className="text-gray-500 font-medium leading-relaxed">
                                            {bid.description}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-2 pt-2">
                                            {bid.requirements.map((req: string, i: number) => (
                                                <span key={`${req}-${i}`} className="px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-xs font-bold border border-gray-100">
                                                    {req}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-col justify-between items-start md:items-end min-w-[200px] gap-4">
                                        <div className="space-y-3 w-full border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                                            <div className="flex items-center gap-2 text-gray-700 font-bold">
                                                <DollarSign className="w-5 h-5 text-green-600" />
                                                <span>{bid.budgetRange}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                                                <Calendar className="w-4 h-4" />
                                                <span>Deadline: {new Date(bid.deadline).toLocaleDateString()}</span>
                                            </div>
                                        </div>

                                        <button className="w-full md:w-auto mt-auto bg-text-dark text-white px-8 py-4 rounded-[20px] font-black hover:bg-black hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 group">
                                            Submit Proposal
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </Container>
            </section>
        </Layout>
    );
}
