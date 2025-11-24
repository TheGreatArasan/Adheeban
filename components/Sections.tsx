import React from 'react';
import { Smartphone, Cpu, Save, BatteryCharging, ExternalLink, Linkedin, Award, Briefcase, MapPin, Phone, Mail } from 'lucide-react';
import { SERVICES, PROJECTS, BUSINESS_INFO } from '../constants';

// --- Helper for WhatsApp ---
const openWhatsApp = (message: string) => {
  const phone = BUSINESS_INFO.contact.phone.replace(/[^0-9]/g, '');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
};

// --- Hero Section ---
export const Hero: React.FC = () => (
  <section id="home" className="relative bg-ait-dark text-white pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-20"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-ait-dark via-ait-dark/80 to-transparent"></div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <div className="inline-block px-4 py-1.5 rounded-full bg-ait-blue/20 border border-ait-blue/50 text-ait-accent text-sm font-semibold mb-6 animate-fade-in-up">
        Expert Mobile & Laptop Care
      </div>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          ADHEEBAN INFO TECH
        </span>
      </h1>
      <p className="mt-4 text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
        {BUSINESS_INFO.tagline}. Professional chip-level service and genuine accessories for all your digital devices.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a href="#store" className="px-8 py-4 rounded-lg bg-ait-blue hover:bg-blue-700 text-white font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all">
          Visit Store
        </a>
        <a href="#services" className="px-8 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-lg backdrop-blur-sm transition-all">
          Book Service
        </a>
      </div>
    </div>
  </section>
);

// --- Services Section ---
const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone size={32} />,
  Cpu: <Cpu size={32} />,
  Save: <Save size={32} />,
  BatteryCharging: <BatteryCharging size={32} />
};

export const ServicesSection: React.FC = () => (
  <section id="services" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-ait-dark">Our Services</h2>
        <p className="mt-4 text-slate-600">Specialized repair and maintenance for your essential devices.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES.map((service) => (
          <div key={service.id} className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-ait-blue/30 hover:shadow-lg transition-all group">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-ait-blue mb-6 shadow-sm group-hover:scale-110 transition-transform">
              {iconMap[service.iconName]}
            </div>
            <h3 className="text-xl font-bold text-ait-dark mb-3">{service.title}</h3>
            <p className="text-slate-500 mb-4 h-12">{service.description}</p>
            <p className="text-sm font-semibold text-ait-blue">{service.priceRange}</p>
            <button 
              onClick={() => openWhatsApp(`Hi AIT, I would like to book a service: ${service.title}`)}
              className="mt-6 w-full py-2 border border-ait-dark text-ait-dark rounded-lg hover:bg-ait-dark hover:text-white transition-colors text-sm font-medium"
            >
              Book Service
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- Portfolio Section ---
export const PortfolioSection: React.FC = () => (
  <section id="portfolio" className="py-20 bg-ait-dark text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold">Technical Expertise</h2>
          <p className="mt-2 text-slate-400">Showcasing our capability in advanced repairs and infrastructure.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <div key={project.id} className="group relative overflow-hidden rounded-xl h-80 cursor-pointer">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-ait-accent text-sm font-medium mb-1">{project.category}</span>
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-slate-300 text-sm">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- Founder & Footer ---
export const FounderAndFooter: React.FC = () => (
  <>
    <section id="about" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-ait-blue p-1">
          <img src="https://picsum.photos/300/300?grayscale" alt="Mr. Arasan" className="w-full h-full rounded-full object-cover" />
        </div>
        <h2 className="text-2xl font-bold text-ait-dark">{BUSINESS_INFO.founder}</h2>
        <p className="text-ait-blue font-medium mb-6">Founder & CEO</p>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
           <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded text-sm">B.E. (Engineering)</span>
           <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded text-sm">Business Management</span>
        </div>
        <p className="text-slate-600 leading-relaxed mb-8">
          "Combining engineering precision with business excellence to deliver top-tier technical solutions for your mobile and laptop needs."
        </p>
        <div className="flex justify-center gap-4">
          <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
            <Linkedin size={20} />
          </button>
          <button className="p-2 bg-slate-800 text-white rounded-full hover:bg-slate-900 transition-colors">
            <Briefcase size={20} />
          </button>
        </div>
      </div>
    </section>

    <footer id="contact" className="bg-ait-dark text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">ADHEEBAN INFO TECH</h3>
          <p className="text-sm leading-relaxed mb-4">
            The premier destination for mobile & laptop sales, service, and accessories in Tiruppur.
          </p>
          <div className="flex items-center gap-2 text-sm">
            <MapPin size={16} className="text-ait-blue" />
            {BUSINESS_INFO.location}
          </div>
        </div>
        
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#store" className="hover:text-white transition-colors">Store</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#loyalty" className="hover:text-white transition-colors">AIT Rewards</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-ait-blue" />
              <span>{BUSINESS_INFO.contact.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-ait-blue" />
              <span>{BUSINESS_INFO.contact.email}</span>
            </li>
            <li className="pt-2">
              <button 
                onClick={() => openWhatsApp("Hi AIT, I have a query regarding your services.")}
                className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-md font-medium transition-colors"
              >
                Chat on WhatsApp
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 text-center text-xs text-slate-500 border-t border-slate-800 pt-8">
        &copy; {new Date().getFullYear()} Adheeban Info Tech. All rights reserved.
      </div>
    </footer>
  </>
);