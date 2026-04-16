import React from 'react';

const Footer = () => (
  <footer className="w-full border-t bg-white mt-12">
    <div className="container mx-auto py-8 px-2 flex flex-col md:flex-row justify-between items-center">
      <div className="mb-4 md:mb-0">
        <span className="font-bold">MARCUS CRUZ FRAGRANCES</span> &copy; {new Date().getFullYear()}
      </div>
      <div className="flex space-x-4">
        <a href="/about" className="hover:underline">Om oss</a>
        <a href="/contact" className="hover:underline">Kontakt</a>
        <a href="/policy" className="hover:underline">Policy</a>
      </div>
    </div>
  </footer>
);

export default Footer;
