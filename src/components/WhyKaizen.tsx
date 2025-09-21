import React from 'react';
import { Award, Target, TrendingUp, Users, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Proven Results',
    description: 'Average ROAS of 5-6x with conversion rates increasing by over 11%'
  },
  {
    icon: Target,
    title: 'Data-Driven Strategy',
    description: 'Every move is strategic, tested, and focused on real growth'
  },
  {
    icon: TrendingUp,
    title: 'Continuous Improvement',
    description: 'Built on the Kaizen philosophy—1% better every day'
  },
  {
    icon: Users,
    title: 'Elite Media Production',
    description: 'Professional content that stops the scroll and builds credibility'
  },
  {
    icon: Zap,
    title: 'Custom Approach',
    description: 'No templates or trends—built from the ground up for your brand'
  },
  {
    icon: Shield,
    title: 'Long-term Partnership',
    description: 'We don\'t just manage—we elevate your entire presence'
  }
];

export default function WhyKaizen() {
  return (
    <section id="why-kaizen" className="relative py-20 bg-black">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="text-4xl">⛩️</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Why <span className="text-red-500">Kaizen?</span>
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Kaizen Management helps athletes, creators, and brands grow with purpose. We provide 
              end-to-end creative and marketing services so you can stay locked in on your vision 
              while we scale your presence.
            </p>
            <p className="text-2xl font-semibold text-red-400 mb-12">
              We don't just manage—we elevate.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 rounded-xl p-6 hover:border-red-500/40 transition-all duration-300 hover:scale-105"
            >
              <div className="mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-400 transition-colors">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/30 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            What Sets Kaizen Apart?
          </h3>
          <p className="text-lg text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Kaizen Management sets itself apart with results that speak louder than promises. 
            Our clients see an average ROAS of 5–6x, with conversion rates increasing by over 11% 
            through our data-driven, personalized strategies. We don't rely on trends or templates—our 
            marketing approach is built from the ground up to align with your brand and dominate your niche.
          </p>
          <div className="text-2xl font-bold text-red-400">
            You are not just getting management—you're getting an advantage no one else offers.
          </div>
        </div>
      </div>
    </section>
  );
}