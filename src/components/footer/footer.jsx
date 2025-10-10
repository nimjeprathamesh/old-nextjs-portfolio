"use client";
import { ThemeContext } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { Vortex } from '../ui/vortex';
import { AuroraBackground } from '../ui/aurora-background';
import Content from './Content';

export default function Footer() {
    const { theme } = useContext(ThemeContext);

    return (
        <footer
            className={cn(
                "relative w-full border-t backdrop-blur-md",
                theme === "dark"
                    ? "bg-black/80 border-gray-800"
                    : "bg-white/80 border-gray-200"
            )}
        >
            <div className="w-screen h-full overflow-hidden relative">
                {theme === "dark" ? (
                    <Vortex
                        backgroundColor="black"
                        className="flex items-center flex-col justify-center w-full h-full"
                    >
                        <Content />
                    </Vortex>
                ) : (
                    <AuroraBackground>
                        <motion.div
                            initial={{ opacity: 0.0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.3,
                                duration: 0.8,
                                ease: "easeInOut",
                            }}
                        >
                            <Content />
                        </motion.div>
                    </AuroraBackground>
                )}
            </div>
            <div className="h-1 bg-gradient-to-r from-transparent via-[#FF7921] to-transparent"></div>
        </footer>
    );
}