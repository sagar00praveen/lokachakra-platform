import Layout from "@/components/Layout";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log("🚀 Submitting contact form...", formData);
      const response = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const errorData = await response.json();
        alert(`Failed to submit: ${errorData.message || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const contactCards = [
    {
      title: "Email Address",
      info: "support@lokachakra.in",
      icon: <Mail className="w-8 h-8 text-white" />,
      color: "bg-blue-600"
    },
    {
      title: "Phone Number",
      info: "+91 123 456 7890",
      icon: <Phone className="w-8 h-8 text-white" />,
      color: "bg-indigo-600"
    },
    {
      title: "Office Address",
      info: "Hyderabad, India",
      icon: <MapPin className="w-8 h-8 text-white" />,
      color: "bg-blue-800"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 bg-gradient-to-r from-[#1A60FD] to-[#004EFF] overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 pointer-events-none">
          <svg
            className="w-full h-auto"
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0 100V50C480 150 960 -50 1440 50V100H0Z"
              fill="white"
            />
          </svg>
        </div>

        <Container className="relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 animate-in fade-in zoom-in duration-700">
            Contact Us with Lokachakra
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
            Have questions? We're here to help you navigate the decentralized future.
          </p>
        </Container>
      </section>

      {/* Contact Cards Section */}
      <section className="py-24 bg-white relative -mt-12 z-20">
        <Container>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {contactCards.map((card, index) => (
              <div key={index} className="bg-white rounded-[40px] p-10 shadow-2xl border border-gray-100 flex flex-col items-center text-center group hover:scale-105 transition-transform duration-500">
                <div className={`w-20 h-20 rounded-[24px] ${card.color} flex items-center justify-center mb-8 shadow-xl group-hover:rotate-12 transition-transform`}>
                  {card.icon}
                </div>
                <h3 className="text-2xl font-black text-text-dark mb-4">{card.title}</h3>
                <p className="text-lg text-text-muted font-bold">{card.info}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-[#F4F8FF]">
        <Container>
          <div className="max-w-4xl mx-auto bg-white rounded-[50px] p-8 md:p-16 shadow-3xl border border-white">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-text-dark mb-4">Please Send Your Request</h2>
              <p className="text-lg text-text-muted font-semibold">Our team will get back to you within 24 hours.</p>
            </div>

            {isSubmitted ? (
              <div className="py-20 flex flex-col items-center text-center space-y-8 animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-12 h-12 text-[#0030D1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-text-dark leading-tight">
                  Request Sent Successfully!
                </h2>
                <p className="text-lg text-text-muted font-semibold max-w-md mx-auto">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-[#0030D1] text-white px-12 py-4 rounded-full font-black text-lg shadow-2xl shadow-blue-500/40 hover:scale-105 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-lg font-black text-text-dark ml-2">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full px-8 py-5 rounded-[24px] bg-blue-50/50 border-2 border-transparent focus:border-[#0030D1] focus:bg-white outline-none transition-all text-lg font-medium"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-lg font-black text-text-dark ml-2">Email ID</label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      className="w-full px-8 py-5 rounded-[24px] bg-blue-50/50 border-2 border-transparent focus:border-[#0030D1] focus:bg-white outline-none transition-all text-lg font-medium"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-lg font-black text-text-dark ml-2">WhatsApp / Contact Number</label>
                  <div className="flex gap-4">
                    <div className="w-32">
                      <select
                        title="Country Code"
                        value={formData.countryCode}
                        onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                        className="w-full px-6 py-5 rounded-[24px] bg-blue-50/50 border-2 border-transparent outline-none text-lg font-bold"
                      >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                    </div>
                    <input
                      type="tel"
                      required
                      placeholder="Enter contact number"
                      className="flex-grow px-8 py-5 rounded-[24px] bg-blue-50/50 border-2 border-transparent focus:border-[#0030D1] focus:bg-white outline-none transition-all text-lg font-medium"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-lg font-black text-text-dark ml-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Tell us what you're looking for..."
                    className="w-full px-8 py-6 rounded-[30px] bg-blue-50/50 border-2 border-transparent focus:border-[#0030D1] focus:bg-white outline-none transition-all text-lg font-medium resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                  <div className="flex justify-end pr-4 text-text-muted font-bold">
                    Min: {formData.message.length}/1000
                  </div>
                </div>

                <div className="pt-8">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#1A60FD] to-[#004EFF] text-white py-6 rounded-[24px] text-2xl font-black shadow-2xl hover:shadow-blue-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-4 group"
                  >
                    Send Request <Send className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </Container>
      </section>
    </Layout>
  );
}
