import { FaArrowUp } from "react-icons/fa";

function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative border-t border-[#E8DDCC] px-6 py-8 md:px-12">
            <p className="text-center text-sm text-[#6B6761]">
                © 2024 Adeela Azeez. Built with React &amp; Tailwind CSS.
            </p>

            <button
                onClick={scrollToTop}
                aria-label="Back to top"
                className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#C89F65] text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
                <FaArrowUp size={16} />
            </button>
        </footer>
    );
}

export default Footer;
