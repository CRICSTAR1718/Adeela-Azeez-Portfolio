import { FaGithub, FaExternalLinkAlt, FaGraduationCap, FaHandsHelping, FaPalette } from "react-icons/fa";

const featuredProject = {
    title: "PrepForge",
    tech: "MERN • AI • OpenAI",
    desc: "An AI-powered smart planner that creates personalized study roadmaps, tracks daily execution, and evaluates productivity using intelligent scoring.",
};

const projects = [
    {
        icon: FaGraduationCap,
        title: "EduSphere",
        tech: "React • Tailwind • Node • MongoDB",
        desc: "University management system with 5 role-based dashboards and secure JWT authentication.",
        link: "https://github.com/CRICSTAR1718/EduSphere",
        demo:"https://edu-sphere-nu-two.vercel.app/"
    },
    {
        icon: FaHandsHelping,
        title: "SkillBridge",
        tech: "MERN Stack",
        desc: "Platform connecting NGOs with volunteers through opportunity discovery and role-based dashboards.",
        link: "https://github.com/springboardmentor7451-lang/SkillBridge-feb-team01"
    },
    {
        icon: FaPalette,
        title: "InnerCanvas",
        tech: "HTML • CSS • JavaScript",
        desc: "Wellness platform combining mood tracking, journaling, and productivity tools.",
        link: "https://github.com/CRICSTAR1718/InnerCanvas",
        demo: "https://cricstar1718.github.io/InnerCanvas/"
    },
];

function Projects() {
    return (
        <section id="projects" className="relative py-24 px-6 md:px-12">
            <img
                src="/images/leaf-decor.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-8 top-16 w-12 opacity-30"
            />

            <div className="mx-auto max-w-6xl">
                <p className="section-label text-center mx-auto">Projects</p>

                <span className="sr-only">Section: Projects</span>
                <p className="mx-auto mt-3 max-w-xl text-center text-base text-[#6B6761] md:text-lg">
                    Things I have built and loved working on.
                </p>

                <div className="card mt-14 grid items-center gap-8 p-8 lg:grid-cols-2 lg:p-10">
                    <div>
                        <span className="inline-block rounded-full bg-[#EFE7DA] px-3 py-1 text-xs font-semibold text-[#C89F65]">
                            Featured Project
                        </span>
                        <h3 className="mt-4 text-3xl font-bold text-[#2B2B2B] md:text-4xl">
                            {featuredProject.title}
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-[#C89F65]">
                            {featuredProject.tech}
                        </p>
                        <p className="mt-4 leading-relaxed text-[#6B6761]">
                            {featuredProject.desc}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <a href="https://github.com/CRICSTAR1718/PrepForge" target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center gap-2 text-sm">
                                <FaGithub />
                                GitHub
                            </a>
                            <a href="#" className="btn-outline inline-flex items-center gap-2 text-sm">
                                <FaExternalLinkAlt className="text-xs" />
                                Live Demo
                            </a>
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <img
                            src="/images/prepforge-screenshot.png"
                            alt="PrepForge dashboard preview"
                            className="w-full max-w-md"
                        />
                    </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {projects.map((project) => (
                        <div key={project.title} className="card flex flex-col p-6">
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE7DA] text-[#C89F65]">
                                <project.icon size={18} />
                            </div>
                            <h3 className="text-lg font-bold text-[#2B2B2B]">{project.title}</h3>
                            <p className="mt-1 text-xs font-semibold text-[#C89F65]">{project.tech}</p>
                            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6B6761]">
                                {project.desc}
                            </p>
                            <div className="mt-5 flex gap-4 text-sm font-semibold">
                                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#C89F65] hover:underline">
                                    <FaGithub />
                                    GitHub
                                </a>
                                <a href={project.demo} className="inline-flex items-center gap-1.5 text-[#6B6761] hover:text-[#C89F65]">
                                    <FaExternalLinkAlt className="text-xs" />
                                    Live Demo
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
