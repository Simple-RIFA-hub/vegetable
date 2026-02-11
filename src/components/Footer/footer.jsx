import React from 'react';
import { FaFacebook, FaInstagram, FaLeaf, FaTwitter, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <section id="contact" className="py-8 bg-primary/20 backdrop-blur-md">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center justify-between">
        
        {/* Logo */}
        <div className="flex justify-center md:justify-start mb-4 md:mb-0">
          <div className="text-2xl flex items-center gap-2 font-bold uppercase">
            <span className="text-primary">Vegetable</span>
            <span className="text-secondary">Store</span>
            <FaLeaf className="text-green-500" />
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center md:justify-end gap-4 text-2xl text-gray-600">
          <a href="#" className="hover:text-green-500 transition-colors"><FaWhatsapp /></a>
          <a href="#" className="hover:text-pink-500 transition-colors"><FaInstagram /></a>
          <a href="#" className="hover:text-blue-600 transition-colors"><FaFacebook /></a>
          <a href="#" className="hover:text-blue-400 transition-colors"><FaTwitter /></a>
        </div>

      </div>
    </section>
  );
};

export default Footer;
