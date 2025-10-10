import { ThemeContext } from '@/context/ThemeContext';
import Image from 'next/image';
import React, { useContext } from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { cn } from '@/lib/utils';

export default function Content() {
    const { theme } = useContext(ThemeContext);

    const socialLinks = [
        {
            name: 'GitHub',
            url: 'https://github.com/nimjeprathamesh',
            icon: <GitHubIcon className="w-5 h-5" />,
            bgColor: 'bg-gray-800 hover:bg-gray-700'
        },
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/prathamesh-nimje-94b43821a/',
            icon: <LinkedInIcon className="w-5 h-5" />,
            bgColor: 'bg-blue-600 hover:bg-blue-700'
        },
        {
            name: 'Indeed',
            url: 'https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage',
            icon: <Image src="/images/indeed.png" width={20} height={20} alt="Indeed" className="rounded-full" />,
            bgColor: 'bg-blue-500 hover:bg-blue-600'
        },
        {
            name: 'Naukri',
            url: 'https://www.naukri.com/mnjuser/profile?id=&altresid',
            icon: <Image src="/images/naukri.png" width={20} height={20} alt="Naukri" className="rounded-full" />,
            bgColor: 'bg-purple-600 hover:bg-purple-700'
        }
    ];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="flex flex-col items-center space-y-6">

                {/* Social Links */}
                <div className="flex items-center justify-center flex-wrap gap-4">
                    {socialLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => window.open(link.url, "_blank")}
                            className={cn(
                                "flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full text-white transition-all duration-200 hover:scale-110 hover:shadow-lg",
                                link.bgColor
                            )}
                            aria-label={`Visit ${link.name} profile`}
                        >
                            {link.icon}
                        </button>
                    ))}
                </div>

                {/* Navigation Links */}
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8">
                    <a
                        href="#hero-section"
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-[#FF7921]",
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        )}
                    >
                        Home
                    </a>
                    <a
                        href="#about-section"
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-[#FF7921]",
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        )}
                    >
                        About
                    </a>
                    <a
                        href="#experience-section"
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-[#FF7921]",
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        )}
                    >
                        Experience
                    </a>
                    <a
                        href="/projects"
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-[#FF7921]",
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        )}
                    >
                        Projects
                    </a>
                    <a
                        href="#contact-section"
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-[#FF7921]",
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        )}
                    >
                        Contact
                    </a>
                </div>

                {/* Copyright */}
                <div className="text-center">
                    <p className={cn(
                        "text-sm",
                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                    )}>
                        © {new Date().getFullYear()} Prathamesh Nimje. All rights reserved.
                    </p>
                    <p className={cn(
                        "text-xs mt-1",
                        theme === "dark" ? "text-gray-500" : "text-gray-400"
                    )}>
                        Built with Next.js & Tailwind CSS
                    </p>
                </div>
            </div>
        </div>
    );
}