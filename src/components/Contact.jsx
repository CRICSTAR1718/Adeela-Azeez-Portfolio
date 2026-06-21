import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
    return (
        <section id="contact" className="relative overflow-hidden py-24 px-6 md:px-12">
            <div className="mx-auto max-w-4xl text-center">
                <p className="section-label">Let&apos;s Connect</p>
                <span className="sr-only">Section: Let&apos;s Connect</span>
                <p className="mx-auto mt-3 max-w-lg text-base text-[#6B6761] md:text-lg">
                    Open to internships, collaborations, and exciting opportunities.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:flex-wrap sm:gap-10">
                    <a
                        href="mailto:adeelaazeez9@gmail.com"
                        className="inline-flex items-center gap-3 text-[#2B2B2B] transition hover:text-[#C89F65]"
                    >
                        <FaEnvelope className="text-[#C89F65]" />
                        adeelaazeez9@gmail.com
                    </a>
                    <a
                        href="tel:+918948873595"
                        className="inline-flex items-center gap-3 text-[#2B2B2B] transition hover:text-[#C89F65]"
                    >
                        <FaPhone className="text-[#C89F65]" />
                        +91 8948873595
                    </a>
                    <span className="inline-flex items-center gap-3 text-[#2B2B2B]">
                        <FaMapMarkerAlt className="text-[#C89F65]" />
                        Gurgaon, India
                    </span>
                </div>
            </div>

            <img
                src="/images/envelope-illustration.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 right-8 w-48 opacity-80 md:right-24 md:w-64"
            />
        </section>
    );
}

export default Contact;
