import { FaGraduationCap, FaCode, FaBriefcase, FaTrophy } from "react-icons/fa";

const stats = [
    { icon: FaGraduationCap, value: "9.26 CGPA", label: "" },
    { icon: FaCode, value: "4+ Projects", label: "" },
    { icon: FaBriefcase, value: "1 Internship", label: "" },
    { icon: FaTrophy, value: "All Sems", label: "Dean's List" },
];

function About() {
    return (
        <section id="about" className="relative py-24 px-6 md:px-12">
            <img
                src="/images/leaf-decor.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-20 w-14 rotate-180 opacity-30"
            />

            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
                <div className="card overflow-hidden p-3">
                    <img
                        src="/images/about-photo.jpg"
                        alt="Workspace with laptop and motivational quote"
                        className="w-full rounded-2xl"
                    />
                </div>

                <div>
                    <p className="section-label">About Me</p>
                    <span className="sr-only">Section: About Me</span>
                    <h2 className="mt-2 text-3xl font-bold text-[#2B2B2B] md:text-4xl">
                        Get to know me!
                    </h2>
                    <p className="mt-6 text-base leading-relaxed text-[#6B6761] md:text-lg">
                        I am a Computer Science student at K.R. Mangalam University,
                        passionate about MERN development, Data Structures &amp; Algorithms,
                        and AI-powered systems. I enjoy building scalable products that
                        solve real-world problems.
                    </p>

                    <div className="mt-10 grid grid-cols-2 gap-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="card flex items-center gap-4 p-5"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFE7DA] text-[#C89F65]">
                                    <stat.icon size={20} />
                                </div>
                                <div>
                                    <p className="text-base font-bold text-[#2B2B2B]">{stat.value}</p>
                                    {stat.label && (
                                        <p className="text-xs text-[#6B6761]">{stat.label}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
