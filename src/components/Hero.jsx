import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { SiCodeforces } from 'react-icons/si';
import { SiCodechef } from 'react-icons/si';
import heroImage from "../assets/profile/hijabi-coder.png";

function Hero() {
    return (
        <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
            <img
                src="/images/leaf-decor.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-32 w-16 opacity-40"
            />

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-12 lg:grid-cols-2">
                {/* Coding-profile doodles (background for the whole page feel) */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <img
                        src="/images/code-doodles.svg"
                        alt=""
                        aria-hidden="true"
                        className="absolute left-6 top-24 hidden w-28 opacity-15 md:block"
                    />
                    <img
                        src="/images/code-doodles.svg"
                        alt=""
                        aria-hidden="true"
                        className="absolute right-0 top-36 hidden w-20 rotate-12 opacity-10 lg:block"
                    />
                    <img
                        src="/images/code-doodles.svg"
                        alt=""
                        aria-hidden="true"
                        className="absolute left-1/3 top-[65%] hidden w-24 -rotate-6 opacity-10 lg:block"
                    />
                    <img
                        src="/images/code-doodles.svg"
                        alt=""
                        aria-hidden="true"
                        className="absolute right-10 top-[70%] w-20 rotate-6 opacity-10 md:block"
                    />
                </div>

                <div>
                    <p className="mb-3 text-base text-[#6B6761]">Hello!!</p>

                    <h1 className="text-4xl font-extrabold leading-tight text-[#2B2B2B] md:text-5xl lg:text-[3.25rem]">
                        I&apos;m{" "}
                        <span className="text-[#C89F65]">Adeela Azeez</span>
                    </h1>

                    <p className="mt-4 text-lg font-bold text-[#444] md:text-xl">
                        MERN Stack Developer | Problem Solver | AI Explorer
                    </p>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B6761] md:text-lg">
                        I build scalable web applications using the MERN stack and
                        explore AI-powered systems to solve real-world problems.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <a href=".\public\ADEELA_AZEEZ.pdf" download className="btn-primary">
                            Download Resume
                        </a>
                        <a href="#contact" className="btn-outline">
                            Let&apos;s Connect
                        </a>
                    </div>

                    <div className="mt-8 flex gap-5 text-xl text-[#2B2B2B]">
                        <a href="https://github.com/CRICSTAR1718" target="_blank" rel="noreferrer" aria-label="GitHub">
                            <FaGithub className="transition hover:text-[#C89F65]" />
                        </a>
                        <a href="https://www.linkedin.com/in/adeela-azeez/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                            <FaLinkedin className="transition hover:text-[#C89F65]" />
                        </a>
                        <a href="https://leetcode.com/u/Adeela1609/" target="_blank" rel="noreferrer" aria-label="LeetCode">
                            <SiLeetcode className="transition hover:text-[#C89F65]" />
                        </a>
                        <a href="https://codeforces.com/profile/Adeela1609" target="_blank" rel="noreferrer">
                            <SiCodeforces size={40} className="transition hover:text-[#C89F65] size-5" />
                        </a>
                        <a href="https://www.codechef.com/users/adeela1609" target="_blank" rel="noreferrer">
                            <SiCodechef size={40} className="transition hover:text-[#C89F65] size-5" />
                        </a>
                        <a href="mailto:adeelaazeez9@gmail.com" aria-label="Email">
                            <FaEnvelope className="transition hover:text-[#C89F65]" />
                        </a>
                    </div>
                </div>

                <div className="relative flex justify-center">
                    <img
                        src={heroImage}
                        alt="Adeela Azeez coding illustration"
                        className="h-auto w-full max-w-sm object-contain md:max-w-md lg:max-w-xl"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
