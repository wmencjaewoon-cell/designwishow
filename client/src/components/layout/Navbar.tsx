import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "@assets/image_1771996267910.png";

const navLinks = [
  { name: "홈", path: "/" },
  { name: "시공사례", path: "/projects" },
  { name: "시공자재", path: "/materials" },
  { name: "실시간 시공현장", path: "/live" },
  { name: "서비스", path: "/services" },
  { name: "상업공간", path: "/commercial" },
  { name: "견적서작성", path: "/estimate-full" },
  { name: "간단견적", path: "/estimate-simple" },
  { name: "상담신청", path: "/estimate" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm border-b py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 flex items-center justify-center overflow-hidden rounded-lg bg-white p-1 shadow-sm group-hover:scale-105 transition-transform">
              <img 
                src={logoImg} 
                alt="디자인위쇼 로고" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className={`font-bold text-2xl tracking-tight transition-colors ${isScrolled ? "text-foreground" : location === '/' ? "text-white" : "text-foreground"}`}>
              디자인위쇼
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-[15px] font-medium transition-colors hover:text-primary whitespace-nowrap ${
                  location === link.path 
                    ? "text-primary" 
                    : isScrolled ? "text-foreground/80" : location === '/' ? "text-white/90" : "text-foreground/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            className="xl:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={isScrolled || location !== '/' ? "text-foreground" : "text-white"} />
            ) : (
              <Menu className={isScrolled || location !== '/' ? "text-foreground" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background border-b shadow-xl xl:hidden"
          >
            <div className="flex flex-col px-4 py-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-lg font-medium p-2 rounded-lg ${
                    location === link.path ? "bg-secondary text-primary" : "text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
