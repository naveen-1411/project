import React from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';
import WorldMap from './WorldMap';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* World Map Background */}
      <WorldMap />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4 mr-2" />
            1% Better Every Day
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="text-6xl">⛩️</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              Welcome To
              <span className="block text-red-500 mt-2">KAIZEN</span>
              <span className="block text-3xl md:text-4xl font-normal text-gray-300 mt-4">
                Management
              </span>
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            We don't follow trends. <span className="text-red-400 font-semibold">We set the standard.</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <a href="#contact" className="group bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center">
            Get Started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#services" className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
            View Our Work
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border border-red-500/20 rounded-lg p-6">
            <div className="text-3xl font-bold text-red-500 mb-2">5-6x</div>
            <div className="text-gray-300">Average ROAS</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-red-500/20 rounded-lg p-6">
            <div className="text-3xl font-bold text-red-500 mb-2">11%+</div>
            <div className="text-gray-300">Conversion Increase</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-red-500/20 rounded-lg p-6">
            <div className="text-3xl font-bold text-red-500 mb-2">100%</div>
            <div className="text-gray-300">Custom Strategy</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-red-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-red-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}