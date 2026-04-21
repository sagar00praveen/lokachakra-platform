import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, ChevronRight, Menu, X, Sun } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./ui/container";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const managerInfoStr = localStorage.getItem("managerInfo");
  const isLoggedIn = !!managerInfoStr;
  let portalPath = "/";
  let userRole = "";

  if (managerInfoStr) {
    try {
      const user = JSON.parse(managerInfoStr);
      userRole = user.role;
      if (user.role === 'student') portalPath = "/student-portal";
      else if (user.role === 'returnToWork') portalPath = "/rtw-portal";
      else if (user.role === 'recruiter' || user.role === 'startup') portalPath = "/recruiter-portal";
      else if (user.role === 'college') portalPath = "/college-portal";
      else if (user.role === 'lokaHR') portalPath = "/lokahr-portal";
      else if (user.role === 'manager') portalPath = "/manager-portal";
    } catch (e) { }
  }

  const handleLogout = () => {
    localStorage.removeItem("managerToken");
    localStorage.removeItem("managerInfo");
    navigate("/login");
  };

  let navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Return to Work", href: "/return-to-work" },
    { name: "Programs", href: "#", hasDropdown: true },
    {
      name: "Services",
      href: "#",
      hasDropdown: true,
      dropdownItems: [
        { name: "Ecosystem", href: "/ecosystem", hasArrow: true },
        { name: "Lokachain", href: "/lokachain" },
        { name: "Browse Jobs", href: "/browse-jobs" },
        { name: "Post a Job", href: "/post-a-job" },
        { name: "RFP Bids", href: "/rfp-bids" },
      ]
    },
    { name: "News & Updates", href: "/news" },
    { name: "Contact Us", href: "/contact" },
  ];

  if (userRole === "student") {
    navLinks = navLinks.filter(link => link.name !== "Return to Work" && link.name !== "Programs" && link.name !== "Services");
  } else if (userRole === "returnToWork") {
    navLinks = [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "News & Updates", href: "/news" },
      { name: "Apply for Jobs", href: "/browse-jobs" },
    ];
  } else if (userRole === "lokaHR") {
    navLinks = [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Job Applications", href: "/lokahr-portal?tab=jobs" },
      { name: "RTW Registrations", href: "/lokahr-portal?tab=rtw" },
      { name: "Hackathons Registrations", href: "/lokahr-portal?tab=hackathons" },
      { name: "News & Updates", href: "/news" },
    ];
  } else if (userRole === "manager") {
    navLinks = [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Job Applications", href: "/manager-portal?tab=jobs" },
      { name: "RTW Registrations", href: "/manager-portal?tab=rtw" },
      { name: "Hackathons Registrations", href: "/manager-portal?tab=hackathons" },
      { name: "Manage News", href: "/manager-portal?tab=news" },
    ];
  } else if (userRole === "college") {
    navLinks = [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Post a Job", href: "/post-a-job" },
      { name: "Post Hackathon", href: "/post-hackathon" },
      { name: "Manage Students", href: "/manage-students" },
      { name: "News & Updates", href: "/news" },
      { name: "Contact Us", href: "/contact" },
    ];
  } else if (userRole === "admin") {
    // Replace standard navigation with Database Collections for Admins
    navLinks = [
      { name: "Users", href: "/admin/managers" },
      { name: "Ecosystem Registrations", href: "/admin/registrations-ecosystem" },
      { name: "RTW Registrations", href: "/admin/registrations-rtw" },
      { name: "Jobs", href: "/admin/jobs" },
      { name: "Hackathons", href: "/admin/hackathons" },
      { name: "RFPs", href: "/admin/rfps" },
      { name: "Contact Forms", href: "/admin/contact" },
    ];
  }

  return (
    <header className="z-50 relative">
      {/* Main Navigation */}
      <nav className="bg-[#0047ff] py-5">
        <Container>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <span className="text-white text-[22px] font-black tracking-tight">LOKACHAKRA</span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-5 xl:gap-8">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  {link.hasDropdown ? (
                    <>
                      <button className="text-white/90 font-semibold text-[14px] hover:text-white transition flex items-center gap-1 py-1">
                        {link.name} <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
                      </button>
                      {link.dropdownItems && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 mt-2 w-48 bg-white rounded-xl shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform translate-y-2 group-hover:translate-y-0 border border-gray-100">
                          {link.dropdownItems.map((item) => (
                            <Link
                              key={item.name}
                              to={item.href}
                              className="px-5 py-2.5 text-[14px] font-bold text-gray-700 hover:bg-gray-50 hover:text-[#0047ff] flex items-center justify-between transition"
                            >
                              {item.name}
                              {item.hasArrow && <ChevronRight className="w-4 h-4 text-gray-400" />}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={link.href}
                      className={cn(
                        "text-white/90 font-semibold text-[14px] hover:text-white transition whitespace-nowrap",
                        location.pathname === link.href && "text-white border-b-2 border-white pb-1"
                      )}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Right Buttons */}
            <div className="hidden md:flex items-center gap-3 xl:gap-5 flex-shrink-0">
              <button className="p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition">
                <Sun className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              {userRole === 'admin' ? (
                <button
                  onClick={handleLogout}
                  className="px-6 py-2.5 rounded-full border border-white text-white font-bold text-[14px] hover:bg-white/10 transition"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/feedback"
                    className="px-6 py-2.5 rounded-full border border-white text-white font-bold text-[14px] hover:bg-white/10 transition"
                  >
                    Feedback
                  </Link>
                  {isLoggedIn ? (
                    <>
                      {userRole !== 'college' && userRole !== 'lokaHR' && userRole !== 'manager' && (
                        <Link
                          to={portalPath}
                          className="px-6 py-2.5 rounded-full bg-white text-[#0047ff] font-bold text-[14px] hover:bg-gray-100 transition shadow-lg"
                        >
                          Profile
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="px-6 py-2.5 rounded-full border border-white text-white font-bold text-[14px] hover:bg-white/10 transition"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      className="px-6 py-2.5 rounded-full bg-white text-[#0047ff] font-bold text-[14px] hover:bg-gray-100 transition shadow-lg"
                    >
                      Login
                    </Link>
                  )}
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden fixed inset-0 top-[120px] bg-[#0047ff] z-50 p-6 shadow-2xl overflow-y-auto">
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <div key={link.name} className="flex flex-col">
                    {link.hasDropdown ? (
                      <>
                        <div className="text-white font-bold text-xl py-2 flex items-center justify-between border-b border-white/10">
                          {link.name}
                          <ChevronDown className="w-5 h-5" />
                        </div>
                        {link.dropdownItems && (
                          <div className="pl-6 flex flex-col gap-4 py-4 bg-white/5 rounded-xl my-2">
                            {link.dropdownItems.map((item) => (
                              <Link
                                key={item.name}
                                to={item.href}
                                className="text-white/80 font-bold text-lg hover:text-white transition"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={link.href}
                        className={cn(
                          "text-white font-bold text-xl py-2 flex items-center justify-between border-b border-white/10",
                          location.pathname === link.href && "text-white border-l-4 border-white pl-4"
                        )}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="flex flex-col gap-4 pt-8 border-t border-white/20">
                  {userRole === 'admin' ? (
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="w-full px-5 py-4 rounded-full border border-white text-white font-bold text-lg text-center"
                    >
                      Logout
                    </button>
                  ) : (
                    <>
                      <Link
                        to="/feedback"
                        className="w-full px-5 py-4 rounded-full border border-white text-white font-bold text-lg text-center"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Feedback
                      </Link>
                      {isLoggedIn ? (
                        <>
                          {userRole !== 'college' && userRole !== 'lokaHR' && userRole !== 'manager' && (
                            <Link
                              to={portalPath}
                              className="w-full px-5 py-4 rounded-full bg-white text-[#0047ff] font-bold text-lg text-center"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Profile
                            </Link>
                          )}
                          <button
                            onClick={() => {
                              handleLogout();
                              setIsMenuOpen(false);
                            }}
                            className="w-full px-5 py-4 rounded-full border border-white text-white font-bold text-lg text-center"
                          >
                            Logout
                          </button>
                        </>
                      ) : (
                        <Link
                          to="/login"
                          className="w-full px-5 py-4 rounded-full bg-white text-[#0047ff] font-bold text-lg text-center"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Login
                        </Link>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </Container>
      </nav>

      {/* Bottom Bar / Scrolling News Ticker */}
      <div className="bg-[#0030D1] border-t border-white/10 py-3 overflow-hidden relative">
        <div className="whitespace-nowrap flex animate-marquee group-hover:pause">
          <p className="inline-block text-white text-[13px] md:text-sm font-medium px-4">
            Exciting News: LOKACHAKRA and NRI Institute of Technology(Deemed to be University) have partnered to launch the Lokachakra Innovation & Technology Labs at the college as part of a Center of Excellence (CoE).
          </p>
          <p className="inline-block text-white text-[13px] md:text-sm font-medium px-4">
            Exciting News: LOKACHAKRA and NRI Institute of Technology(Deemed to be University) have partnered to launch the Lokachakra Innovation & Technology Labs at the college as part of a Center of Excellence (CoE).
          </p>
          <p className="inline-block text-white text-[13px] md:text-sm font-medium px-4">
            Exciting News: LOKACHAKRA and NRI Institute of Technology(Deemed to be University) have partnered to launch the Lokachakra Innovation & Technology Labs at the college as part of a Center of Excellence (CoE).
          </p>
        </div>
      </div>
    </header>
  );
}
