"use client";
import { useContext } from "react";
import { motion } from "framer-motion";
import About from "@/components/about/about.jsx";
import Contact from "@/components/contact/Contact.jsx";
import { Experience } from "@/components/experience/Experience.jsx";
import Footer from "@/components/footer/footer.jsx";
import Header from "@/components/header/Header.jsx";
import HeroSection from "@/components/hero/HeroSection.jsx";
import Project from "@/components/project/Project.jsx";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { SidebarProvider } from "@/components/ui/sidebar.jsx";
import { ThemeContext } from "@/context/ThemeContext";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { PinContainer } from "@/components/ui/3d-pin";
import { cn } from "@/lib/utils";
import Image from "next/image";

function HeroContent() {
  const { theme } = useContext(ThemeContext);
  const words = `Hi, my name is`;
  const span = [{ text: "Prathamesh Nimje", className: "text-blue-500 dark:text-blue-500" }];
  const name = `I build apps for the web.`;
  const info = `As a BCCA Computer Application graduate and MCA Computer Application post graduate student, I have a solid foundation in full-stack web development. Skilled in creating user-friendly, responsive web applications with React and its ecosystem, I am passionate about delivering seamless, dynamic user experiences.`;

  return (
    <section id="home" className="min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center lg:text-left">
          <TextGenerateEffect
            words={words}
            className={cn(
              "text-[#FF7921] font-medium text-lg sm:text-xl leading-snug pb-2 mt-20 sm:mt-24 lg:mt-32",
              theme === "dark" ? "mt-32" : "mt-12"
            )}
          />

          <TypewriterEffectSmooth
            words={span}
            className={cn(
              "mt-4 sm:mt-6 lg:mt-8 leading-tight font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl",
              theme === "dark" ? "text-white" : "text-black"
            )}
          />

          <TextGenerateEffect
            words={name}
            className={cn(
              "mt-2 sm:mt-3 leading-tight font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl",
              theme === "dark" ? "text-white" : "text-black"
            )}
          />

          <TextGenerateEffect
            words={info}
            className={cn(
              "pt-6 sm:pt-8 mb-6 sm:mb-8 font-normal text-base sm:text-lg max-w-2xl mx-auto lg:mx-0",
              theme === "dark" ? "text-white" : "text-black"
            )}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open("https://github.com/nimjeprathamesh", "_blank")}
            className="animate-shimmer cursor-pointer bg-[linear-gradient(110deg,#FF7921,45%,#FFA351,55%,#FF7921)] bg-[length:200%_100%] font-bold text-white transition-colors focus:outline-none hover:bg-[linear-gradient(110deg,#e65c00,45%,#ff944d,55%,#e65c00)] py-3 sm:py-4 px-6 sm:px-8 rounded-xl"
          >
            View my projects
          </motion.button>
        </div>
      </div>
    </section>
  );
}

function AboutContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16">
          <TextGenerateEffect
            words="About Me"
            className={cn(
              "text-2xl sm:text-3xl lg:text-4xl font-bold mb-4",
              theme === "dark" ? "text-white" : "text-black"
            )}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="prose prose-lg max-w-none">
              <TextGenerateEffect
                words="Hello! My name is Prathamesh Nimje and I enjoy creating things that live on the internet. My interest in web development started back in 2020 when I decided to try editing custom Tumblr themes — turns out hacking together a custom reblog button taught me a lot about HTML & CSS!"
                className={cn(
                  "text-base sm:text-lg leading-relaxed mb-6",
                  theme === "dark" ? "text-white" : "text-black"
                )}
              />

              <TextGenerateEffect
                words="Here are a few technologies I have been working with recently:"
                className={cn(
                  "text-lg sm:text-xl font-semibold mb-4",
                  theme === "dark" ? "text-white" : "text-black"
                )}
              />

              <div className="grid grid-cols-2 gap-4 text-sm sm:text-base">
                <div className="space-y-2">
                  {['HTML5', 'JavaScript (ES6+)', 'React.js', 'Git/Github', 'Material UI', 'MySQL'].map((tech, index) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-[#FF7921]">▸</span>
                      <span className={theme === "dark" ? "text-white" : "text-black"}>{tech}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="space-y-2">
                  {['CSS3', 'Node.js', 'Next.js', 'Tailwind CSS', 'React Native', 'UI/UX'].map((tech, index) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.6 }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-[#FF7921]">▸</span>
                      <span className={theme === "dark" ? "text-white" : "text-black"}>{tech}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <CardContainer className="inter-var">
              <CardBody className={cn(
                "relative group/card w-auto sm:w-[30rem] h-auto rounded-xl p-6 border",
                theme === "dark"
                  ? "bg-black border-white/[0.2] hover:shadow-2xl hover:shadow-emerald-500/[0.1]"
                  : "bg-white border-black/[0.1] hover:shadow-2xl hover:shadow-neutral-500/[0.1]"
              )}>
                <CardItem translateZ="100" className="w-full mt-4">
                  <Image
                    src="/images/pratham.jpeg"
                    alt="Prathamesh Nimje"
                    height={600}
                    width={600}
                    className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  />
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16">
          <TextGenerateEffect
            words="Work Experience"
            className={cn(
              "text-2xl sm:text-3xl lg:text-4xl font-bold mb-4",
              theme === "dark" ? "text-white" : "text-black"
            )}
          />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 sm:space-y-12">
            {/* Current Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={cn(
                "backdrop-blur-sm rounded-xl p-6 sm:p-8 border hover:scale-[1.02] transition-all duration-300",
                theme === "dark"
                  ? "bg-white/5 border-white/10 hover:bg-white/10"
                  : "bg-white/20 border-gray-200/30 hover:bg-white/30"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <TextGenerateEffect
                    words="Full-Stack Developer @Radical Global"
                    className={cn(
                      "text-xl sm:text-2xl font-bold",
                      theme === "dark" ? "text-white" : "text-black"
                    )}
                  />
                  <p className={cn(
                    "text-sm sm:text-base mt-1",
                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                  )}>
                    Sep 2024 - Present
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "Focusing on building and enhancing Mobile applications using React Native, Node.js, and MySQL.",
                  "I have successfully developed 1 Mobile application and currently developing another Mobile application, leveraging React Native for dynamic front-end interfaces, Node.js for scalable back-end solutions, and MySQL for efficient data management.",
                  "Utilize Native templates to customize React Native apps and employ the React Native and React Native Paper UI library to create consistent, user-friendly interfaces."
                ].map((text, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-[#FF7921] mt-1">▸</span>
                    <p className={cn(
                      "text-sm sm:text-base",
                      theme === "dark" ? "text-white" : "text-black"
                    )}>
                      {text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Previous Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={cn(
                "backdrop-blur-sm rounded-xl p-6 sm:p-8 border hover:scale-[1.02] transition-all duration-300",
                theme === "dark"
                  ? "bg-white/5 border-white/10 hover:bg-white/10"
                  : "bg-white/20 border-gray-200/30 hover:bg-white/30"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <TextGenerateEffect
                    words="React JS Intern @Itxn Platform"
                    className={cn(
                      "text-xl sm:text-2xl font-bold",
                      theme === "dark" ? "text-white" : "text-black"
                    )}
                  />
                  <p className={cn(
                    "text-sm sm:text-base mt-1",
                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                  )}>
                    Nov 2023 - May 2024
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "Focusing on building and enhancing React applications using React Js.",
                  "I have successfully developed custom components, forms and interfaces, leveraging React for dynamic front-end interfaces.",
                  "In this company I developed various things for the platform to create Banking related web application and debugged and resolved issues related to React components."
                ].map((text, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-[#FF7921] mt-1">▸</span>
                    <p className={cn(
                      "text-sm sm:text-base",
                      theme === "dark" ? "text-white" : "text-black"
                    )}>
                      {text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectContent() {
  const { theme } = useContext(ThemeContext);

  const projects = [
    {
      title: "My Debt Tracker",
      description: "Track, manage & automate debtors & creditors for smarter business.",
      image: "https://play-lh.googleusercontent.com/HVm-Hnmg8qaqkFaXasxn-mAxz87JWPplcEX_7cT_cRy8pmLCCHUNiiFIeLz_B2mVxqwxVBo4bHWGKGZk8gNlvg=w240-h480-rw",
      link: "https://play.google.com/store/apps/details?id=com.peccular.debttracker"
    },
    {
      title: "Mechanic Invoice Manager",
      description: "Simplify business billing with Mechanic Invoice Manager Android App.",
      image: "https://play-lh.googleusercontent.com/NjToYwGI2tpC6rxvkJeWgWL_XWIbCED_ayx-8EH11FcnIe7KE6aFlRbFEkB3EavJf06Bz0S6QREYI3nFk8_K=w240-h480-rw",
      link: "https://play.google.com/store/apps/details?id=com.peccular.mechanic"
    }
  ];

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16">
          <TextGenerateEffect
            words="Featured Projects"
            className={cn(
              "text-2xl sm:text-3xl lg:text-4xl font-bold mb-4",
              theme === "dark" ? "text-white" : "text-black"
            )}
          />
          <TextGenerateEffect
            words="Projects I have developed"
            className={cn(
              "text-lg",
              theme === "dark" ? "text-gray-300" : "text-gray-600"
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <PinContainer
                title={project.title}
                href={project.link}
                className="w-full"
              >
                <div className={cn(
                  "flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem]",
                  theme === "dark" ? "text-white" : "text-black"
                )}>
                  <h3 className={cn(
                    "max-w-xs !pb-2 !m-0 font-bold text-base",
                    theme === "dark" ? "text-slate-100" : "text-slate-900"
                  )}>
                    {project.title}
                  </h3>
                  <div className={cn(
                    "text-base !m-0 !p-0 font-normal",
                    theme === "dark" ? "text-slate-500" : "text-slate-600"
                  )}>
                    <span className="text-slate-500">
                      {project.description}
                    </span>
                  </div>
                  <div className="flex flex-1 w-full rounded-lg mt-4 bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 justify-center items-center">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={120}
                      height={120}
                      className="rounded-lg object-cover"
                    />
                  </div>
                </div>
              </PinContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
        <TextGenerateEffect
          words="Contact Me"
          className="text-[#FF7921] font-bold text-lg mb-4"
        />

        <TextGenerateEffect
          words="Get In Touch"
          className={cn(
            "text-3xl sm:text-4xl lg:text-5xl font-bold mb-6",
            theme === "dark" ? "text-white" : "text-black"
          )}
        />

        <TextGenerateEffect
          words="I'm currently open to new opportunities, and my inbox is always open. Whether you have a question, a potential role, or just want to connect, I'll do my best to respond!"
          className={cn(
            "text-lg mb-8 max-w-2xl mx-auto",
            theme === "dark" ? "text-white" : "text-black"
          )}
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.open("mailto:nimjeprathamesh1@gmail.com", "_blank")}
          className="animate-shimmer cursor-pointer bg-[linear-gradient(110deg,#FF7921,45%,#FFA351,55%,#FF7921)] bg-[length:200%_100%] font-bold text-white transition-colors focus:outline-none hover:bg-[linear-gradient(110deg,#e65c00,45%,#ff944d,55%,#e65c00)] py-4 px-8 rounded-xl"
        >
          Mail Me
        </motion.button>
      </div>
    </section>
  );
}

export default function Home() {
  const { theme } = useContext(ThemeContext);

  // if (theme === "dark") {
  //   return (
  //     <SidebarProvider>
  //       <Header />
  //       <div className="font-serif">
  //         <HeroSection />
  //         <About />
  //         <Experience />
  //         <Project />
  //         <Contact />
  //       </div>
  //       <Footer />
  //     </SidebarProvider>
  //   );
  // }

  return (
    <SidebarProvider>
      <Header />
      <div className="font-serif">
        <HeroSection />
        <About />
        <Experience />
        <Project />
        <Contact />
      </div>
      <Footer />
    </SidebarProvider>
  );
}