import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Foundation from './components/Foundation';
import Metrics from './components/Metrics';
import Services from './components/Services';
import Demo from './components/Demo';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-black">
      <div className="noise-bg"></div>
      <Navbar />
      <main>
        <Hero />
        <Foundation />
        {/* <Metrics /> */}
        <Services />
        <Demo />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
