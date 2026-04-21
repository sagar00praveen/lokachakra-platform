import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";
import { Users, Mail, Phone, X, Plus } from "lucide-react";

export default function ManageStudents() {
    const [students, setStudents] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newStudentEmail, setNewStudentEmail] = useState("");
    const [newStudentPassword, setNewStudentPassword] = useState("");

    const fetchStudents = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem("managerToken");
            const response = await fetch("http://localhost:8080/api/managers", {
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { "Authorization": `Bearer ${token}` } : {})
                }
            });

            if (response.ok) {
                const json = await response.json();
                // Safely extract the array of users depending on API response format
                const data = Array.isArray(json) ? json : (json.data || Object.values(json).find(val => Array.isArray(val)) || []);

                // Filter to only show users with the 'student' role
                const studentData = data.filter((user: any) => user.role === 'student');
                setStudents(studentData);
            }
        } catch (error) {
            console.error("Error fetching students:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleAddStudent = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("managerToken");
            const response = await fetch("http://localhost:8080/api/managers", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { "Authorization": `Bearer ${token}` } : {})
                },
                body: JSON.stringify({
                    email: newStudentEmail,
                    password: newStudentPassword,
                    role: "student"
                })
            });

            if (response.ok) {
                setIsAddModalOpen(false);
                setNewStudentEmail("");
                setNewStudentPassword("");
                fetchStudents();
            } else {
                alert("Failed to create student credentials");
            }
        } catch (error) {
            console.error("Error creating student:", error);
        }
    };

    return (
        <Layout>
            <div className="min-h-[calc(100vh-100px)] bg-gray-50 py-12">
                <Container>
                    <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex justify-center items-center">
                                <Users className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black text-[#1a1a1a]">Manage Students</h1>
                                <p className="text-gray-500 font-medium mt-1">View and manage student profiles.</p>
                            </div>
                        </div>
                        <button onClick={() => setIsAddModalOpen(true)} className="bg-[#0047ff] text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2 w-full md:w-auto">
                            <Plus className="w-5 h-5" /> Add Student
                        </button>
                    </div>

                    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
                        {isLoading ? (
                            <p className="text-gray-500 font-bold text-center py-8">Loading students...</p>
                        ) : students.length === 0 ? (
                            <p className="text-gray-500 font-bold text-center py-8">No students found.</p>
                        ) : (
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {students.map((student, idx) => (
                                    <div key={student._id || idx} className="border border-gray-100 p-6 rounded-2xl hover:shadow-md transition-shadow">
                                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 font-black text-xl">
                                            {student.name ? student.name.charAt(0).toUpperCase() : 'S'}
                                        </div>
                                        <h3 className="font-bold text-lg text-gray-900">{student.name || 'Student'}</h3>
                                        <div className="mt-4 space-y-2 text-sm text-gray-500">
                                            <div className="flex items-center gap-2">
                                                <Mail className="w-4 h-4" /> {student.email}
                                            </div>
                                            {student.phone && (
                                                <div className="flex items-center gap-2">
                                                    <Phone className="w-4 h-4" /> {student.phone}
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => setSelectedStudent(student)}
                                            className="mt-6 w-full py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-colors"
                                        >
                                            View Profile
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </Container>
            </div>

            {/* Student Profile Modal */}
            {selectedStudent && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-[32px] p-8 max-w-2xl w-full relative shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                        <button
                            onClick={() => setSelectedStudent(null)}
                            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="overflow-y-auto pr-2">
                            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 font-black text-3xl mx-auto">
                                {selectedStudent.name ? selectedStudent.name.charAt(0).toUpperCase() : 'S'}
                            </div>
                            <h2 className="text-2xl font-black text-center text-[#1a1a1a] mb-2">{selectedStudent.name || 'Student'}</h2>
                            <p className="text-center text-gray-500 font-medium mb-8 capitalize">{selectedStudent.role}</p>

                            <div className="space-y-4 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
                                <div className="flex items-center gap-3 text-sm">
                                    <Mail className="w-5 h-5 text-gray-400" />
                                    <span className="text-gray-700 font-bold">{selectedStudent.email}</span>
                                </div>
                                {selectedStudent.phone && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <Phone className="w-5 h-5 text-gray-400" />
                                        <span className="text-gray-700 font-bold">{selectedStudent.phone}</span>
                                    </div>
                                )}
                            </div>

                            {/* Render All Additional Profile Data */}
                            {Object.keys(selectedStudent).filter(key => !['_id', 'password', '__v', 'name', 'email', 'phone', 'role', 'token'].includes(key)).length > 0 && (
                                <div className="mt-8">
                                    <h3 className="text-lg font-black text-gray-800 mb-4">Detailed Information</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {Object.entries(selectedStudent)
                                            .filter(([key, value]) => !['_id', 'password', '__v', 'name', 'email', 'phone', 'role', 'token'].includes(key) && value !== null && value !== '')
                                            .map(([key, value]) => (
                                                <div key={key} className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
                                                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                                    </span>
                                                    <span className="text-sm text-gray-700 font-bold break-words">
                                                        {typeof value === 'object' ? (Array.isArray(value) ? value.join(', ') : JSON.stringify(value)) : String(value)}
                                                    </span>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <button onClick={() => setSelectedStudent(null)} className="mt-8 w-full py-4 bg-[#0047ff] text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95 shrink-0">
                            Close Profile
                        </button>
                    </div>
                </div>
            )}

            {/* Add Student Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-[32px] p-8 max-w-md w-full relative shadow-2xl animate-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setIsAddModalOpen(false)}
                            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                            <Plus className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-black text-[#1a1a1a] mb-2">Add New Student</h2>
                        <p className="text-gray-500 font-medium mb-6">Create credentials for a new student. They will complete their profile upon logging in.</p>

                        <form onSubmit={handleAddStudent} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Email Address*</label>
                                <input required type="email" value={newStudentEmail} onChange={e => setNewStudentEmail(e.target.value)} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" placeholder="student@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Temporary Password*</label>
                                <input required type="password" value={newStudentPassword} onChange={e => setNewStudentPassword(e.target.value)} className="w-full px-5 py-4 rounded-xl border-2 border-gray-50 focus:border-[#0047ff] outline-none transition-all text-sm font-medium" placeholder="••••••••" />
                            </div>
                            <button type="submit" className="w-full mt-6 py-4 bg-[#0047ff] text-white font-black text-lg rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 active:scale-95">
                                Create Credentials
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}