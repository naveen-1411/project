import React from 'react';
import { Target, TrendingUp, Monitor, Camera, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Target,
    title: 'Meta Ads',
    description: 'Our Meta Ads service is built to deliver real results. We design and manage high-performing ad campaigns that drive targeted traffic straight to your website.',
    features: [
      'Laser-targeted audiences',
      'Conversion-optimized funnels',
      'Real-time analytics & performance tracking',
      'Retargeting to boost ROI'
    ],
    gradient: 'from-red-500 to-red-600'
  },
  {
    icon: TrendingUp,
    title: 'TikTok Ads',
    description: 'We create scroll-stopping TikTok ads designed to capture attention and convert. From concept to execution, we craft content that speaks to your target audience.',
    features: [
      'High-converting creatives',
      'Strategic audience targeting',
      'Clear call-to-actions (CTAs)',
      'Optimized for traffic & conversions'
    ],
    gradient: 'from-red-600 to-red-700'
  },
  {
    icon: Monitor,
    title: 'Website Creation/Management',
    description: 'Your website is your digital storefront. We design and manage custom websites that not only look stunning but are optimized for performance.',
    features: [
      'Custom, mobile-friendly designs',
      'Fast loading & SEO-optimized',
      'Ongoing maintenance & updates',
      'Built to convert visitors into customers'
    ],
    gradient: 'from-red-700 to-red-800'
  },
  {
    icon: Camera,
    title: 'Brand Photography',
    description: 'We deliver high-quality brand photography that tells your story, builds trust, and creates a lasting impression.',
    features: [
      'Professional, high-resolution imagery',
      'Tailored to your brand\'s style and goals',
      'Perfect for websites, social media, & ads',
      'Visuals that stop the scroll and build credibility'
    ],
    gradient: 'from-red-800 to-red-900'
  }
];

export default function Services() {
  return (
    <section id="services" className="relative py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="text-4xl">⛩️</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Our <span className="text-red-500">Services</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            End-to-end creative and marketing services designed to elevate your brand and drive real results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-red-500/40"
            >
              <div className="flex items-center mb-6">
                <div className={`p-4 rounded-xl bg-gradient-to-r ${service.gradient} mr-4`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a 
                href="#contact"
                className="group/btn inline-flex items-center text-red-400 hover:text-red-300 font-semibold transition-colors"
              >
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}