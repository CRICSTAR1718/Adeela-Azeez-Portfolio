import { FaMedal, FaStar, FaFire, FaTrophy } from "react-icons/fa";

const achievements = [
    { icon: FaMedal, title: "Dean's Honor List (All Semesters)" },
    { icon: FaStar, title: "9.26 CGPA in B.Tech CSE" },
    { icon: FaFire, title: "200 Days Coding Streak" },
    { icon: FaTrophy, title: "School Topper in Class XII" },
];

function Achievements() {
    return (
        <section id="achievements" className="py-24 px-6 md:px-12">
            <div className="mx-auto max-w-6xl">
                <p className="section-label text-center mx-auto">Achievements</p>

                <span className="sr-only">Section: Achievements</span>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {achievements.map((item) => (
                        <div
                            key={item.title}
                            className="card flex items-center gap-4 p-5"
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE7DA] text-[#C89F65]">
                                <item.icon size={18} />
                            </div>
                            <p className="text-sm font-semibold leading-snug text-[#2B2B2B]">
                                {item.title}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Achievements;
