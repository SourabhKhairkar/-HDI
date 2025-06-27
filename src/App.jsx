import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Components
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import About from './pages/About';
import BrandLogo from './Components/BrandLogo/BrandLogo';
import ServicesHero from './Components/Services/ServicesHero'; 
import Testimonials from './Components/Testimonials/Testimonials';
import BlogsComp from './Components/BlogsComp/BlogsComp';
import Newsletter from './Components/Newsletter/Newsletter';
import Footer from './Components/Footer/Footer';
import Services from './pages/Services';
import ServiceDetail from './Components/ServiceDetail'
import Insights from './pages/Insights'
import Contact from './Components/Contact/Contact';

const HomePage = () => (
  <>
    <Hero id="home" />
    <BrandLogo />
    <ServicesHero id="services" /> {/* Services preview on home page */}
    <Testimonials />
    <BlogsComp id="projects" />
    <Newsletter />
  </>
);

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      offset: 100,
      delay: 100,
      once: true,
    });
    
    return () => {
      AOS.refresh();
    };
  }, []);

  return (
    <Router basename="">
      <div className="overflow-x-hidden bg-white dark:bg-black duration-300">
        <Navbar />
        <main>
          <Routes>
            <Route path="/react-vite-deploy" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} /> {/* Full services page */}
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/insights" element={<Insights />}/>
            <Route path="/contact" element={<Contact/>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;