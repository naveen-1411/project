import React from 'react';

const logoUrl = new URL('../../assest/logo.png', import.meta.url).href;

export default function Footer() {
  return (
    <footer className="bg-black border-t border-red-500/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center gap-3">
              <img 
                src={logoUrl} 
                alt="Kaizen logo" 
                className="h-8 w-8 object-contain" 
              />
              <div>
                <h3 className="text-2xl font-bold text-white tracking-wider">KAIZEN</h3>
                <p className="text-gray-400 text-sm">Management</p>
              </div>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm mb-2">
              © 2024 Kaizen Management. All rights reserved.
            </p>
            <p className="text-red-400 text-sm font-medium">
              1% Better Every Day
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}