import { FiDownload } from "react-icons/fi";
import fevicon from "../assets/favicon.png"
const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#achievements", label: "Achievements" },
    { href: "#contact", label: "Contact" },
];

function Navbar() {
    return (
        <nav className="fixed top-0 z-50 w-full border-b border-[#E8DDCC]/60 bg-[#FDFCF8]/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
                <a href="#" className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C89F65] p-1 shadow-md">
                        <img
                            src={fevicon}
                            alt="logo"
                            className="h-10 w-10 rounded-full object-cover"
                        />
                    </div>
                    <span className="text-lg font-bold text-[#2B2B2B]">Adeela Azeez</span>
                </a>

                <ul className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-sm font-medium text-[#2B2B2B] transition hover:text-[#C89F65]"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href=".\public\ADEELA_AZEEZ.pdf"
                    download
                    className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                    <FiDownload className="text-base" />
                    Resume
                </a>
            </div>
        </nav>
    );
}

export default Navbar;
