import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievments";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackgroundDoodles from "./components/BackgroundDoodles";

function App() {
    return (
        <div>
            
            <BackgroundDoodles />
            <Navbar />
            <Hero />
            <BackgroundDoodles />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
