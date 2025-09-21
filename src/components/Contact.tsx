import React from 'react';
import { Mail, Instagram, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 bg-gradient-to-t from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="text-4xl">⛩️</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to <span className="text-red-500">Elevate</span> Your Brand?
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Let's discuss how we can help you achieve 1% better results every day.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/5 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red-400 transition-colors">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Email Us</h3>
                  <p className="text-gray-400">Get in touch directly</p>
                </div>
              </div>
              <a 
                href="mailto:management@ownkaizen.com"
                className="text-red-400 hover:text-red-300 font-semibold text-lg transition-colors flex items-center group/link"
              >
                management@ownkaizen.com
                <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red-400 transition-colors">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Follow Us</h3>
                  <p className="text-gray-400">Stay updated with our work</p>
                </div>
              </div>
              <a 
                href="https://instagram.com/ownKaizen"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 hover:text-red-300 font-semibold text-lg transition-colors flex items-center group/link"
              >
                @ownKaizen
                <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Set the Standard?
              </h3>
              <p className="text-lg text-red-100 mb-8">
                Join the brands that don't follow trends—they create them.
              </p>
              <button className="bg-white text-red-500 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center mx-auto">
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}