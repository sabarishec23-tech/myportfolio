import Navbar from './components/Navbar.jsx';
import Home from './sections/Home.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen bg-black text-ivory">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:border focus:border-champagne focus:bg-obsidian focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-champagne-light focus:shadow-lg"
      >
        Skip to content
      </a>

      <Navbar />

      <div className="golden-wave-surface">
        <main id="main-content">
          <Home />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
