import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/ui/Header/Header';
import { Hero } from './components/sections/Hero/Hero';
import { About } from './components/sections/About/About';
import { Services } from './components/sections/Services/Services';
import { WhyMe } from './components/sections/WhyMe/WhyMe';
import { Contact } from './components/sections/Contact/Contact';
import { Footer } from './components/sections/Footer/Footer';
import './App.scss';

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
