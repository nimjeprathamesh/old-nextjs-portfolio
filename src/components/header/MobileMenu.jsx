"use client";
import { ThemeContext } from "@/context/ThemeContext.jsx";
import { cn } from "@/lib/utils";
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Image from "next/image";
import { useContext, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function MobileMenu() {
  const { theme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    {
      label: "Home",
      href: "#hero-section",
      icon: <HomeOutlinedIcon className="w-5 h-5" />
    },
    {
      label: "About",
      href: "#about-section",
      icon: <InfoOutlinedIcon className="w-5 h-5" />
    },
    {
      label: "Experience",
      href: "#experience-section",
      icon: <WorkOutlineOutlinedIcon className="w-5 h-5" />
    },
    {
      label: "Projects",
      href: "/projects",
      icon: <ArticleOutlinedIcon className="w-5 h-5" />
    },
    {
      label: "Contact",
      href: "#contact-section",
      icon: <CallOutlinedIcon className="w-5 h-5" />
    }
  ];

  // Close menu when clicking outside or pressing escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleLinkClick = (href) => {
    setIsOpen(false);
    
    if (href.startsWith('#')) {
      // Handle internal navigation
      setTimeout(() => {
        const element = document.getElementById(href.substring(1));
        if (element) {
          const headerOffset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      // Handle external navigation
      window.location.href = href;
    }
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/nimjeprathamesh',
      icon: '/images/github.png'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/prathamesh-nimje-94b43821a/',
      icon: '/images/linkedin.png'
    },
    {
      name: 'Indeed',
      url: 'https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage',
      icon: '/images/indeed.png'
    },
    {
      name: 'Naukri',
      url: 'https://www.naukri.com/mnjuser/profile?id=&altresid',
      icon: '/images/naukri.png'
    }
  ];

  return (
    <>
      {/* Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative z-50 p-2 rounded-lg transition-colors duration-200",
          "hover:bg-gray-100 dark:hover:bg-gray-800",
          theme === "dark" ? "text-white" : "text-black"
        )}
        aria-label="Toggle menu"
      >
        {isOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
      </button>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={cn(
              "fixed top-0 right-0 h-full w-80 max-w-[85vw] z-50 lg:hidden",
              "flex flex-col shadow-2xl backdrop-blur-md border-l",
              theme === "dark" 
                ? "bg-black/95 border-gray-700" 
                : "bg-white/95 border-gray-200"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/pratham.jpeg"
                  className="w-10 h-10 rounded-full object-cover"
                  width={40}
                  height={40}
                  alt="Profile"
                />
                <div>
                  <h3 className={cn(
                    "font-semibold text-sm",
                    theme === "dark" ? "text-white" : "text-black"
                  )}>
                    Prathamesh Nimje
                  </h3>
                  <p className={cn(
                    "text-xs",
                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                  )}>
                    Full-Stack Developer
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => setIsOpen(false)}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  "hover:bg-gray-100 dark:hover:bg-gray-800",
                  theme === "dark" ? "text-white" : "text-black"
                )}
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 px-6 py-4">
              <nav className="space-y-2">
                {links.map((link, index) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleLinkClick(link.href)}
                    className={cn(
                      "w-full flex items-center gap-4 p-3 rounded-lg transition-all duration-200",
                      "hover:bg-gray-100 dark:hover:bg-gray-800",
                      "hover:text-[#FF7921] hover:translate-x-1",
                      theme === "dark" ? "text-white" : "text-black"
                    )}
                  >
                    {link.icon}
                    <span className="font-medium">{link.label}</span>
                  </motion.button>
                ))}
                
                {/* Resume Button */}
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: links.length * 0.1 }}
                  onClick={() => {
                    window.open("/pdf/Prathamesh_Nimje_Resume.pdf", "_blank");
                    setIsOpen(false);
                  }}
                  className="w-full mt-4 animate-shimmer cursor-pointer bg-[linear-gradient(110deg,#FF7921,45%,#FFA351,55%,#FF7921)] bg-[length:200%_100%] font-bold text-white py-3 px-4 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  Download Resume
                </motion.button>
              </nav>
            </div>

            {/* Social Links */}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-center gap-4">
                {socialLinks.map((social, index) => (
                  <motion.button
                    key={social.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    onClick={() => {
                      window.open(social.url, "_blank");
                      setIsOpen(false);
                    }}
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-[#FF7921] hover:text-white"
                    aria-label={`Visit ${social.name} profile`}
                  >
                    <Image
                      src={social.icon}
                      width={20}
                      height={20}
                      alt={social.name}
                      className="rounded-full"
                    />
                  </motion.button>
                ))}
              </div>
              
              {/* Copyright */}
              <p className={cn(
                "text-center text-xs mt-4",
                theme === "dark" ? "text-gray-500" : "text-gray-400"
              )}>
                © {new Date().getFullYear()} Prathamesh Nimje
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}