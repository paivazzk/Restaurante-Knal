import React from 'react';
import Navbar from './components/NavBar';
import Hero from './components/Hero';
import Historia from './components/Historia';
import Pilares from './components/Pilares';
import Galeria from './components/Galeria';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#FBF9F4] text-[#2C2A29] min-h-screen font-sans antialiased selection:bg-[#A3845E]/30">
      <Navbar />
      <Hero />
      <Historia />
      <Pilares />
      <Galeria />
      <Footer />
    </div>
  );
}