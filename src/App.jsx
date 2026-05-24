import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Categories from './components/Categories';
import Support from './components/Support';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-light text-dark">
      <Navbar />
      <Hero />
      <TrustBar />
      <Categories />
      <Support />
      <Contact />
      <Footer />
    </div>
  );
}