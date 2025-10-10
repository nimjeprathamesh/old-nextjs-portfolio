"use client";
import { cn } from '@/lib/utils.js';
import { ThemeContext } from "@/context/ThemeContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { useContext, useState } from "react";
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import { usePathname } from 'next/navigation';

export const MenuItem = ({ setActive, active, item, icon, href, className }) => {
  const { theme } = useContext(ThemeContext);
  const path = usePathname();
  const isActive = path === "/projects" && item === "Projects";
  console.log("active", active, item);
  
  return (
    <div onMouseEnter={() => setActive(item)} className={cn("relative select-none", className)}>
      <motion.div
        transition={{ duration: 0.3 }}
        className={cn(
          "flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg transition-colors duration-200",
          "hover:text-[#FF7921]",
          theme === "dark" ? "text-white" : "text-black"
        )}
      >
        <Link href={href} className="flex items-center gap-2">
          <span className={cn("text-sm", isActive ? "text-pink-500" : "",)}>{icon}</span>
          <span className={cn("text-sm font-medium", isActive ? "text-pink-500" : "",)}>{item}</span>
        </Link>
      </motion.div>
    </div>
  );
};

export const Menu = ({ setActive, children, className }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className={cn(
        "relative rounded-full backdrop-blur-md border-2 px-6 py-3",
        "flex items-center justify-center space-x-1 sm:space-x-2 lg:space-x-4",
        "shadow-lg transition-all duration-200",
        theme === "dark" 
          ? "bg-transparent border-gray-700 shadow-[#FF7921]/20" 
          : "bg-transparent border-gray-200/50 shadow-gray-300/50",
        className
      )}
    >
      {children}
    </nav>
  );
};

export default function Navbar({ className }) {
    const [active, setActive] = useState(null);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const headerOffset = 100; // Account for fixed header
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className={cn("flex items-center", className)}>
            <Menu setActive={setActive}>
                <MenuItem
                    setActive={setActive}
                    active={active}
                    item="Home"
                    href="#hero-section"
                    icon={<HomeOutlinedIcon />}
                />
                <MenuItem
                    setActive={setActive}
                    active={active}
                    item="About"
                    href="#about-section"
                    icon={<InfoOutlinedIcon />}
                />
                <MenuItem
                    setActive={setActive}
                    active={active}
                    item="Experience"
                    href="#experience-section"
                    icon={<WorkOutlineOutlinedIcon />}
                />
                <MenuItem
                    setActive={setActive}
                    active={active}
                    item="Projects"
                    href="/projects"
                    icon={<ArticleOutlinedIcon />}
                />
                <MenuItem
                    setActive={setActive}
                    active={active}
                    item="Contact"
                    href="#contact-section"
                    icon={<CallOutlinedIcon />}
                />
                
                {/* Resume Button */}
                <button
                    onClick={() => window.open("/pdf/Prathamesh_Nimje_Resume.pdf", "_blank")}
                    className="animate-shimmer cursor-pointer active:translate-y-[2px] bg-[linear-gradient(110deg,#FF7921,45%,#FFA351,55%,#FF7921)] bg-[length:200%_100%] font-bold text-white transition-colors focus:outline-none hover:bg-[linear-gradient(110deg,#e65c00,45%,#ff944d,55%,#e65c00)] px-4 py-2 rounded-lg text-sm"
                >
                    Resume
                </button>
            </Menu>
        </div>
    );
}