import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AmbientScene } from './components/layout/AmbientScene';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Principles } from './components/sections/Principles';
import { Capabilities } from './components/sections/Capabilities';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Process } from './components/sections/Process';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';
import { WhatsAppFab } from './components/ui/WhatsAppFab';

export const App = () => (
  <ThemeProvider>
    <ToastProvider>
      <AmbientScene />
      <Header />
      <main id="top" className="relative z-10">
        <Hero />
        <About />
        <Principles />
        <Capabilities />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </ToastProvider>
  </ThemeProvider>
);
