import Image from 'next/image';
import HeroImage from '@/public/bellzzz_with_the_cam.jpg';
import Hero from './(Home)/(Hero)/hero';
import Projects from './(Home)/(Projects)/projects';
import Gallery from './(Home)/(Gallery)/gallery';
import Contact from './(Home)/(Contact)/contact';
import About from './(Home)/(About)/about';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <Hero></Hero>
      <Projects></Projects>
      <Gallery></Gallery>
      <Contact></Contact>
      <About></About>
    </div>
  );
}
