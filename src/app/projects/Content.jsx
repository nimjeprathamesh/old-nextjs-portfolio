"use client";

import React, { useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TextGenerateEffect } from '@/components/ui/text-generate-effect';
import Image from 'next/image';
import { ExternalLink, X } from 'lucide-react';
import { cards, cn } from '@/lib/utils';
import { ThemeContext } from '@/context/ThemeContext';

export default function Content({ 
    id, 
    active, 
    setActive,
    showModals = true 
}) {
    const { theme } = useContext(ThemeContext);

    return (
        <>
            {/* Title */}
            <div className="text-center mb-16 px-4">
                <TextGenerateEffect
                    words="Apps I have published"
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                />
            </div>

            {/* Project Cards */}
            <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid gap-6 sm:gap-8">
                    {cards.map((card) => (
                        <motion.div
                            layoutId={`card-${card.title}-${id}`}
                            key={`card-${card.title}-${id}`}
                            onClick={() => setActive(card)}
                            className={cn(
                                "group backdrop-blur-sm border rounded-xl p-4 sm:p-6 cursor-pointer transition-all duration-300",
                                theme === "dark" ? "border-[rgba(255, 255, 255, 0.1)]" : "border-2 border-[#ccc]"
                            )}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                '--tw-ring-color': 'rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                                {/* Project Image */}
                                <motion.div
                                    layoutId={`image-${card.title}-${id}`}
                                    className="flex-shrink-0 self-center sm:self-start"
                                >
                                    <div className="w-32 h-32 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center overflow-hidden">
                                        <Image
                                            width={500}
                                            height={500}
                                            src={card.src}
                                            alt={card.title}
                                            className="w-full h-full sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top"
                                        />
                                    </div>
                                </motion.div>

                                {/* Project Info */}
                                <div className="flex-grow text-center sm:text-left">
                                    <motion.h3
                                        layoutId={`title-${card.title}-${id}`}
                                        className="text-lg sm:text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors"
                                    >
                                        {card.title}
                                    </motion.h3>
                                    <motion.p
                                        layoutId={`description-${card.description}-${id}`}
                                        className={cn("text-sm sm:text-base mb-4 sm:mb-0", theme === "dark" ? "text-gray-300" : "text-[#aaa]")}
                                    >
                                        {card.description}
                                    </motion.p>
                                </div>

                                {/* CTA Button */}
                                <div className="flex-shrink-0 self-center">
                                    <motion.button
                                        layoutId={`button-${card.title}-${id}`}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                                    >
                                        {card.ctaText}
                                        <ExternalLink size={16} />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modals (Conditional) */}
            {showModals && (
                <>
                    {/* Modal Overlay */}
                    <ModalOverlay active={active} />
                    
                    {/* Modal Content */}
                    <ModalContent 
                        active={active} 
                        setActive={setActive} 
                        id={id} 
                    />
                </>
            )}
        </>
    );
}

// Modal Overlay Component
function ModalOverlay({ active }) {
    return (
        <AnimatePresence>
            {active && typeof active === "object" && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                />
            )}
        </AnimatePresence>
    );
}

// Modal Content Component
function ModalContent({ active, setActive, id }) {
    return (
        <AnimatePresence>
            {active && typeof active === "object" && (
                <div className="fixed inset-0 grid place-items-center z-[60] p-4">
                    <motion.div
                        layoutId={`card-${active.title}-${id}`}
                        className="w-full max-w-2xl max-h-[90vh] rounded-xl overflow-hidden flex flex-col backdrop-blur-sm"
                        style={{
                            backgroundColor: 'rgba(17, 24, 39, 0.95)',
                            borderColor: 'rgba(255, 255, 255, 0.1)',
                        }}
                    >
                        {/* Close Button */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                            onClick={() => setActive(null)}
                        >
                            <X size={20} />
                        </motion.button>

                        {/* Modal Image */}
                        <motion.div
                            layoutId={`image-${active.title}-${id}`}
                            className="h-48 sm:h-64 flex items-center justify-center overflow-hidden"
                        >
                            <Image
                                width={200}
                                height={200}
                                src={active.src}
                                alt={active.title}
                                className="w-full h-full sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top"
                            />
                        </motion.div>

                        {/* Modal Content */}
                        <div className="p-6 flex-grow overflow-auto">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <motion.h3
                                        layoutId={`title-${active.title}-${id}`}
                                        className="text-xl sm:text-2xl font-bold mb-2"
                                    >
                                        {active.title}
                                    </motion.h3>
                                    <motion.p
                                        layoutId={`description-${active.description}-${id}`}
                                        className="text-gray-400"
                                    >
                                        {active.description}
                                    </motion.p>
                                </div>
                                <motion.a
                                    layoutId={`button-${active.title}-${id}`}
                                    href={active.ctaLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap ml-4"
                                >
                                    {active.ctaText}
                                    <ExternalLink size={16} />
                                </motion.a>
                            </div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-gray-300"
                            >
                                {typeof active.content === "function"
                                    ? active.content()
                                    : active.content}
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}