"use client";
import { ThemeContext } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";
import { useContext } from "react";
import { TextGenerateEffect } from "../ui/text-generate-effect";
import ImageSection from "./ImageSection";
import InfoSection from "./InfoSection";
import { usePathname } from "next/navigation";
import Button from "../Button";

export default function Content({ words, heading }) {
    const { theme } = useContext(ThemeContext);
    const route = usePathname();

    // Define all projects data
    const allProjects = [
        {
            imageSrc: "/images/tms.png",
            href: "https://tour-management-system-xi.vercel.app/",
            title: "Tour Management System",
            span: "Tour Management System",
            info: "I developed an Tour Mnagement System project using Chakra UI, React JS, Node JS, Express JS and MySQL in which customer can contact tour guides and book tours and admin can create, update and delete the packages destinations and many more.",
            languages: [`MERN-Stack`, `Chakra UI`, `React JS`, `Node JS`, `Express JS`, `MySQL`],
            gitLink: "https://github.com/nimjeprathamesh/tour-management-system",
            liveLink: "https://tour-management-system-xi.vercel.app/"
        },
        {
            imageSrc: "/images/challenges-app.png",
            href: "https://challenges-app-seven.vercel.app/",
            title: "Challenges App",
            span: "Challenges App",
            info: "I developed an Challenges Web App project like a Todo List using React JS, Node JS, Express JS and MySQL in user can add new challenges. By default it display as active and user can mark it as completed or failed.",
            languages: [`MERN-Stack`, `React JS`, `Node JS`, `Express JS`, `MySQL`],
            gitLink: "https://github.com/nimjeprathamesh/challenges",
            liveLink: "https://challenges-app-seven.vercel.app/"
        },
        {
            imageSrc: "/images/food-order.png",
            href: "https://food-order-app-eight-xi.vercel.app/",
            title: "Food Order App",
            span: "Food Order App",
            info: "I developed an Food Order Web App project using React JS, Node JS, Express JS and MySQL in which customer can add the order into cart. After that customer can place the order.",
            languages: [`MERN-Stack`, `React JS`, `Node JS`, `Express JS`, `MySQL`],
            gitLink: "https://github.com/nimjeprathamesh/food_order",
            liveLink: "https://food-order-app-eight-xi.vercel.app/"
        },
        {
            imageSrc: "/images/event-creation.png",
            href: "https://events-creation-app.vercel.app/",
            title: "Events Creation App",
            span: "Events Creation App",
            info: "I developed an Event Creation Web App project using React JS, Node JS, Express JS and MySQL. In this project user can create, update and delete the events.",
            languages: [`MERN-Stack`, `React JS`, `Node JS`, `Express JS`, `MySQL`],
            gitLink: "https://github.com/nimjeprathamesh/events-creation",
            liveLink: "https://events-creation-app.vercel.app/"
        }
    ];

    const isProjectPage = route === "/projects";
    const projectsToShow = isProjectPage ? allProjects : allProjects.slice(0, 2);

    return (
        <div
            className={cn(
                "p-4 w-full 2xl:pt-16 2xl:pb-32 2xl:px-72 xl:pb-24 xl:px-40 lg:px-8 md:p-12",
                theme === "dark" ? null : "absolute top-0"
            )}
        >
            <TextGenerateEffect
                words={words}
                className={cn(
                    "pb-2 text-2xl font-bold 2xl:pb-6 xl:pb-6 lg:pb-6 md:pb-4 leading-snug",
                    theme === "dark" ? "text-white mt-24" : "text-black mt-72 2xl:mt-24 xl:mt-24 lg:mt-24 md:mt-72"
                )}
            />

            {projectsToShow.map((project, index) => (
                <div
                    key={project.title}
                    className={cn(
                        "w-full flex flex-col justify-between mt-12 gap-12",
                        route === "/projects" && {
                            "2xl:flex 2xl:flex-row 2xl:px-28 2xl:gap-12": index % 2 === 0,
                            "2xl:flex 2xl:flex-row-reverse 2xl:px-28 2xl:gap-12": index % 2 === 1,
                            "xl:flex xl:flex-row xl:gap-12": index % 2 === 0,
                            "xl:flex xl:flex-row-reverse xl:gap-12": index % 2 === 1,
                            "lg:flex lg:flex-row lg:gap-12": index % 2 === 0,
                            "lg:flex lg:flex-row-reverse lg:gap-12": index % 2 === 1,
                            "md:flex md:flex-col md:gap-32": true,
                        },
                        route !== "/projects" && {
                            "2xl:flex 2xl:flex-row 2xl:px-28 2xl:gap-12": index === 0,
                            "2xl:flex 2xl:flex-row-reverse 2xl:px-28 2xl:gap-12": index === 1,
                            "xl:flex xl:flex-row xl:gap-12": index === 0,
                            "xl:flex xl:flex-row-reverse xl:gap-12": index === 1,
                            "lg:flex lg:flex-row lg:gap-12": index === 0,
                            "lg:flex lg:flex-row-reverse lg:gap-12": index === 1,
                            "md:flex md:flex-col md:gap-32": true,
                        }
                    )}
                >
                    <ImageSection
                        src={project.imageSrc}
                        href={project.href}
                        title={project.title}
                    />
                    <InfoSection
                        heading={heading}
                        span={project.span}
                        info={project.info}
                        languages={project.languages}
                        gitLink={project.gitLink}
                        liveLink={project.liveLink}
                    />
                </div>
            ))}
            {!isProjectPage && (
                <Button
                    title="More Projects"
                    className={cn(
                        "text-center py-[0.6rem] px-4 2xl:py-4 xl:py-4 lg:py-4 md:py-4 2xl:px-8 xl:px-8 lg:px-8 md:px-8 rounded-xl flex justify-self-center mt-16",
                    )}
                    redirectUrl="/projects"
                />
            )}
        </div>
    );
};