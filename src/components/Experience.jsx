import { FaBriefcase } from "react-icons/fa";

const highlights = [
    "Worked on SkillBridge, a MERN-based platform connecting volunteers with NGOs.",
    "Built reusable React components and responsive dashboards.",
    "Collaborated using Git workflows and agile practices.",
];

function Experience() {
    return (
        <section id="experience" className="py-24 px-6 md:px-12">
            <div className="mx-auto max-w-5xl">
                <p className="section-label text-center mx-auto">Experience</p>

                <span className="sr-only">Section: Experience</span>

                <div className="card mt-10 flex flex-col gap-6 p-8 md:flex-row md:items-start md:gap-8">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#C89F65] text-white">
                        <FaBriefcase size={22} />
                    </div>

                    <div className="flex-1">
                        <p className="text-sm font-semibold text-[#C89F65]">
                            Feb 2024 – Apr 2024
                        </p>
                        <h3 className="mt-1 text-xl font-bold text-[#2B2B2B] md:text-2xl">
                            Infosys Springboard Internship
                        </h3>
                        <ul className="mt-4 space-y-2 text-[#6B6761]">
                            {highlights.map((item) => (
                                <li key={item} className="flex gap-2 leading-relaxed">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89F65]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Experience;
