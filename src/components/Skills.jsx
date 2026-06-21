import { FaCode, FaDesktop, FaServer, FaDatabase } from "react-icons/fa";

const skills = [
    {
        icon: FaCode,
        category: "Languages",
        items: ["C++", "JavaScript", "Python", "Java"],
    },
    {
        icon: FaDesktop,
        category: "Frontend",
        items: ["React", "Tailwind CSS", "HTML", "CSS"],
    },
    {
        icon: FaServer,
        category: "Backend",
        items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
        icon: FaDatabase,
        category: "Database",
        items: ["MongoDB"],
    },
];

function Skills() {
    return (
        <section id="skills" className="py-24 px-6 md:px-12">
            <div className="mx-auto max-w-6xl text-center">
                <p className="section-label">Skills</p>
                <span className="sr-only">Section: Skills</span>
                <p className="mx-auto mt-3 max-w-xl text-base text-[#6B6761] md:text-lg">
                    Technologies I use to build modern web applications.
                </p>

                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {skills.map((skill) => (
                        <div key={skill.category} className="card p-6 text-left">
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE7DA] text-[#C89F65]">
                                <skill.icon size={18} />
                            </div>
                            <h3 className="mb-4 text-lg font-bold text-[#2B2B2B]">
                                {skill.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skill.items.map((item) => (
                                    <span key={item} className="skill-tag">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
