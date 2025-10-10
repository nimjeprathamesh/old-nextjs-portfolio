"use client";

import React, { useContext, useEffect, useId, useRef, useState } from 'react';
import Header from "@/components/header/Header.jsx";
import Footer from "@/components/footer/footer.jsx";
import Project from '@/components/project/Project';
import { Vortex } from '@/components/ui/vortex';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { ThemeContext } from '@/context/ThemeContext';
import ProjectsList from './Content'; // Import the new component
import { useOutsideClick } from '@/hooks/use-outside-click';
import { motion } from 'framer-motion';

export default function ProjectsPage() {
    const { theme } = useContext(ThemeContext);
    const [active, setActive] = useState(null);
    const ref = useRef(null);
    const id = useId();

    useEffect(() => {
        function onKeyDown(event) {
            if (event.key === "Escape") {
                setActive(false);
            }
        }

        if (active && typeof active === "object") {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [active]);

    useOutsideClick(ref, () => setActive(null));

    const renderProjectsContent = () => (
        <ProjectsList 
            id={id} 
            active={active} 
            setActive={setActive} 
        />
    );

    const renderProjectsWithAnimation = () => (
        <motion.div
            initial={{ opacity: 0.0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
            }}
            className="flex items-center flex-col justify-center w-full h-full"
        >
            <div className="relative">
                {renderProjectsContent()}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen text-white">
            <Header />
            
            {theme === "dark" ? (
                <Vortex
                    backgroundColor="black"
                    className="flex items-center flex-col justify-center w-full h-full"
                >
                    <div className="relative">
                        {renderProjectsContent()}
                    </div>
                </Vortex>
            ) : (
                <AuroraBackground>
                    {renderProjectsWithAnimation()}
                </AuroraBackground>
            )}
            
            <Project />
            <Footer />
        </div>
    );
}