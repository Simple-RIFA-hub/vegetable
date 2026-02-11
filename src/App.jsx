import React from 'react';
import Navbar from './components/Navbar/nav';
import Hero from './components/Hero/hero';
import Menu from './components/Menu/menu';
import Banner from './components/Banners/banner';
import Banner1 from './components/Banners/banner1';
import Banner2 from './components/Banners/banner2';
import Footer from './components/Footer/footer';

const App = () => {
  return (
    <main className='overflow-x-hidden'>
      <Navbar />
      <Hero />
      <Menu />
      <Banner />
      <Banner1 />
      <Banner2 />
      <Footer />
    </main>
  );
};

export default App;
