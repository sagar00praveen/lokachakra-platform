import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, MessageSquare } from "lucide-react";
import { Container } from "./ui/container";

export default function Footer({ onOpenChat }: { onOpenChat?: () => void }) {
  return (
    <footer className="relative bg-[#0030D1] pt-32 pb-8 overflow-hidden">
      {/* White smooth wave curve at top - same style as hero section */}
      <div className="absolute inset-x-0 top-0 pointer-events-none translate-y-[-1px]">
        <svg className="w-full h-auto" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,160 C480,320 960,0 1440,160 V0 H0 Z" fill="#F0F4FA" />
        </svg>
      </div>

      <Container className="relative z-10">
        {/* Support Bot Badge - Positioned at top right like in Image 1 */}
        <div className="flex justify-end mb-12">
          <button
            onClick={onOpenChat}
            className="flex items-center gap-3 bg-gradient-to-r from-[#FF7017] to-[#FFAE17] rounded-xl border-2 border-white p-3 shadow-lg hover:shadow-xl transition group"
          >
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <MessageSquare className="text-white w-6 h-6 fill-white" />
            </div>
            <div className="text-left pr-2">
              <div className="text-white font-extrabold text-sm leading-tight">Support Bot</div>
              <div className="text-white text-[12px] opacity-90 leading-tight">Online</div>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 xl:gap-12 mb-20">
          {/* Column 1: Logo & Description */}
          <div className="space-y-6 lg:max-w-[280px]">
            <Link to="/" className="inline-block">
              <span className="text-white text-[32px] font-black tracking-tight">LOKACHAKRA</span>
            </Link>
            <p className="text-white text-[16px] leading-[1.6] font-medium opacity-90">
              A pioneering decentralized ecosystem for open innovation & growth, fostering collaboration across domains.
            </p>
          </div>

          {/* Column 2: Ecosystem */}
          <div>
            <h4 className="text-white text-[22px] font-bold mb-8">Ecosystem</h4>
            <ul className="space-y-3">
              {[
                { name: "About", path: "/about" },
                { name: "Join the Alpha Launch Waitlist", path: "/register-ecosystem" },
                { name: "COE/Incubation", path: "/coe" },
                { name: "Return To Work", path: "/return-to-work" },
                { name: "Hackathon", path: "/hackathon" },
                { name: "Internship", path: "/internship" },
              ].map((link) => (
                <li key={link.name} className="flex items-start gap-2 group">
                  <span className="text-white/60 mt-1">•</span>
                  <Link to={link.path} className="text-white/80 group-hover:text-white text-[15px] font-medium transition leading-snug">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-white text-[22px] font-bold mb-8">Services</h4>
            <ul className="space-y-3">
              {[
                { name: "Lokachain", path: "/lokachain" },
              ].map((link) => (
                <li key={link.name} className="flex items-start gap-2 group">
                  <span className="text-white/60 mt-1">•</span>
                  <Link to={link.path} className="text-white/80 group-hover:text-white text-[15px] font-medium transition leading-snug">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Our Links */}
          <div>
            <h4 className="text-white text-[22px] font-bold mb-8">Our Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Privacy Policy", path: "/privacy" },
                { name: "Terms & Condition", path: "/terms" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name} className="flex items-start gap-2 group">
                  <span className="text-white/60 mt-1">•</span>
                  <Link to={link.path} className="text-white/80 group-hover:text-white text-[15px] font-medium transition leading-snug">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="space-y-8">
            <h4 className="text-white text-[22px] font-bold mb-8">Contact Us</h4>
            <div className="space-y-5">
              <div className="flex items-center gap-4 text-white/90">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-[15px] font-medium tracking-wide">+91 - 0000000000</span>
              </div>
              <div className="flex items-center gap-4 text-white/90">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-[15px] font-medium">Dummy@gmail.com</span>
              </div>
              <div className="flex items-start gap-4 text-white/90">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-[15px] font-medium leading-relaxed">
                  Lorem Ipsum 120<br />Lorem sector c..
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-4">
              {[
                { Icon: Facebook, link: "#" },
                { Icon: Twitter, link: "#" },
                { Icon: Instagram, link: "#" },
                { Icon: Linkedin, link: "#" },
              ].map((item, i) => (
                <a key={i} href={item.link} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white hover:text-[#0030D1] transition-all">
                  <item.Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright line - centered like Image 1 */}
        <div className="border-t border-white/10 pt-8 mt-12 text-center">
          <p className="text-[#E6EAFF] text-sm font-semibold tracking-wide">
            ©2026 Lokachakra.in | All Rights Reserved
          </p>
        </div>
      </Container>
    </footer>
  );
}
