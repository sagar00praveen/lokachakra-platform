import Layout from "@/components/Layout";
import { Lock, Mail, Eye, EyeOff, LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const roles = [
  { id: 'student', label: 'Student' },
  { id: 'returnToWork', label: 'Return to Work' },
  { id: 'recruiter', label: 'Recruiter / Startup' },
  { id: 'college', label: 'College' },
  { id: 'lokaHR', label: 'LokaHR' },
  { id: 'manager', label: 'Manager' },
  { id: 'admin', label: 'Admin' }
];

export default function ManagerLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student"
  });

  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = () => {
    setFormData({ email: "", password: "", role: "student" });
    setError("");
  };

  const handleRoleSelect = (roleId: string) => {
    setFormData((prev) => ({ ...prev, role: roleId }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:8080/api/auth/manager-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("✅ Login successful");
        localStorage.setItem("managerToken", data.token);
        localStorage.setItem("managerInfo", JSON.stringify(data.manager));

        if (formData.role === "student" || data.manager?.role === "student") {
          navigate("/student-portal");
        } else {
          navigate("/"); // Redirect to home or dashboard
        }
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Network error. Please check if the server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = formData.email && formData.password && formData.role;

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-100px)] flex items-center justify-center p-4 bg-gradient-to-br from-[#1A60FD] to-[#004EFF]">
        <div className="w-full max-w-[1100px] bg-white rounded-[60px] shadow-[0_40px_100px_rgba(0,0,0,0.3)] overflow-hidden relative border-8 border-white/20">
          <div className="grid lg:grid-cols-2">
            {/* Left side - Illustration/Info */}
            <div className="hidden lg:flex flex-col justify-center p-16 bg-[#F4F8FF]">
              <div className="mb-12">
                <h2 className="text-5xl font-black text-text-dark mb-6 leading-tight">
                  Portal Access <br />
                  <span className="text-[#0030D1]">Lokachakra</span>
                </h2>
                <p className="text-xl text-text-muted font-bold leading-relaxed">
                  Secure unified portal for all students, recruiters, partners and ecosystem administrators.
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-lg border border-blue-50">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-[#0030D1]">
                    <Lock className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-text-dark">End-to-end encrypted sessions</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-lg border border-blue-50">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <LogIn className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-text-dark">Activity logging enabled</p>
                </div>
              </div>
            </div>

            {/* Right side - Login Form */}
            <div className="p-8 md:p-16 lg:p-20">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-black text-text-dark mb-4">Welcome Back</h1>
                <p className="text-lg text-text-muted font-bold">Please login to your account</p>
                {error && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl font-bold animate-in fade-in slide-in-from-top-2">
                    {error}
                  </div>
                )}
              </div>

              <form onSubmit={handleLogin} className="space-y-8">

                {/* Role Selection */}
                <div className="space-y-3">
                  <label className="text-lg font-black text-text-dark ml-2">Who is logging in?</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {roles.map((r) => (
                      <div
                        key={r.id}
                        onClick={() => handleRoleSelect(r.id)}
                        className={cn(
                          "cursor-pointer border-2 rounded-2xl p-3 flex flex-col items-center justify-center gap-2 transition-all text-center h-full min-h-[80px]",
                          formData.role === r.id
                            ? "border-[#0030D1] bg-blue-50/50 text-[#0030D1] shadow-sm transform scale-[1.02]"
                            : "border-gray-100 bg-white text-gray-400 hover:border-gray-200 hover:bg-gray-50"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            "w-4 h-4 rounded-full border-2 flex flex-shrink-0 items-center justify-center",
                            formData.role === r.id ? "border-[#0030D1]" : "border-gray-300"
                          )}>
                            {formData.role === r.id && <div className="w-2 h-2 bg-[#0030D1] rounded-full" />}
                          </div>
                          <span className={cn(
                            "font-bold text-sm leading-tight",
                            formData.role === r.id ? "text-text-dark" : "text-gray-500"
                          )}>
                            {r.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-lg font-black text-text-dark ml-2">Email ID</label>
                  <div className="relative">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted w-6 h-6" />
                    <input
                      type="email"
                      required
                      placeholder="user@lokachakra.in"
                      className="w-full pl-16 pr-8 py-5 rounded-[24px] bg-blue-50/50 border-2 border-transparent focus:border-[#0030D1] focus:bg-white outline-none transition-all text-lg font-medium"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-lg font-black text-text-dark ml-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted w-6 h-6" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      className="w-full pl-16 pr-16 py-5 rounded-[24px] bg-blue-50/50 border-2 border-transparent focus:border-[#0030D1] focus:bg-white outline-none transition-all text-lg font-medium"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                    <button
                      type="button"
                      className="absolute right-6 top-1/2 -translate-y-1/2 text-text-muted hover:text-[#0030D1] transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                    </button>
                  </div>
                  <div className="flex justify-end pr-2">
                    <Link to="/forgot-password" title="Forgot Password" className="text-[#0030D1] font-black hover:underline">
                      Forgot Password?
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 py-5 rounded-[24px] border-2 border-gray-200 text-text-dark text-xl font-black hover:bg-gray-50 transition-all"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    disabled={!isFormValid || isLoading}
                    className="flex-[2] py-5 rounded-[24px] bg-gradient-to-r from-[#1A60FD] to-[#004EFF] text-white text-xl font-black shadow-2xl hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:grayscale disabled:scale-100 disabled:shadow-none transition-all flex items-center justify-center gap-3"
                  >
                    {isLoading ? "Logging in..." : "Login Now"} <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}
