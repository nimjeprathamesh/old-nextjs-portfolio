"use client";
import { ThemeContext } from "@/context/ThemeContext.jsx";
import { cn } from "@/lib/utils";
import Image from "next/image.js";
import { useContext } from "react";
import MobileMenu from "./MobileMenu.jsx";
import Navbar from "./Navbar.jsx";
import CustomizedSwitches from "./ThemeToggle.jsx";

export default function Header() {
    const { theme } = useContext(ThemeContext);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-[9999] w-full h-16 sm:h-20 lg:h-24 shadow-lg backdrop-blur-md border-b",
                "flex items-center justify-between px-4 sm:px-6 lg:px-8",
                theme === "dark" 
                    ? "bg-transparent border-2 border-gray-800 shadow-[#FF7921]/20" 
                    : "bg-transparent border-2 border-gray-200/50 shadow-gray-200/50"
            )}
        >
            {/* Logo */}
            <div className="flex items-center flex-shrink-0">
                <Image
                    src={theme === "light" ? "/images/light-logo.png" : "/images/dark-logo.png"}
                    width={48}
                    height={48}
                    alt="logo"
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16"
                    priority
                />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-1 justify-center">
                <Navbar />
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
                <MobileMenu />
            </div>

            <div className="hidden sm:flex items-center ml-4">
                <CustomizedSwitches />
            </div>
        </header>
    );
}