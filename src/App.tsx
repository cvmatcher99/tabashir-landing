import Nav from './components/Nav';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import ProductShowcase from './components/ProductShowcase';
import Journey from './components/Journey';
import AppShowcase from './components/AppShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <div className="aurora" aria-hidden />
      <div className="grid-overlay" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <ProductShowcase />
        <Journey />
        <AppShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
