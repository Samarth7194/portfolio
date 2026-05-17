import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-6 text-center border-t border-gray-800">
      <p className="text-gray-400">
        Built by <span className="text-purple-400 font-semibold">Samarth Vilas Shinde</span> © {currentYear}
      </p>
    </footer>
  );
};

export default Footer;
