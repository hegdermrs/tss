import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { Intro } from './components/Intro';
import { Stats } from './components/Stats';
import { Framework } from './components/Framework';
import { Included } from './components/Included';
import { Testimonial } from './components/Testimonial';
import { Guarantee } from './components/Guarantee';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { useLenis } from './lib/useLenis';

export default function App() {
  useLenis();

  return (
    <div className="grain vignette relative min-h-screen bg-ink">
      <Nav />
      <main>
        <Hero />
        <PainPoints />
        <Intro />
        <Stats />
        <Framework />
        <Included />
        <Testimonial />
        <Guarantee />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
