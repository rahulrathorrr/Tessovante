import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Server, Layout, Database, ShieldCheck, CircuitBoard } from 'lucide-react';

export default function Capabilities() {
  
  const capabilities = [
    {
      title: "System Architecture & Design",
      description: "We design architectures that define clear interaction patterns, scalability paths, and long-term adaptability.",
      icon: <CircuitBoard className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Backend Engineering",
      description: "We build secure and robust backend systems that handle business logic, data processing, and integrations.",
      icon: <Server className="w-6 h-6 text-indigo-600" />
    },
    {
      title: "Frontend Engineering",
      description: "We develop responsive, intuitive user interfaces with a focus on usability, accessibility, and performance.",
      icon: <Layout className="w-6 h-6 text-violet-600" />
    },
    {
      title: "Data Processing & Management",
      description: "We design systems for efficient data storage, processing, and analysis while maintaining data integrity.",
      icon: <Database className="w-6 h-6 text-cyan-600" />
    },
    {
      title: "Quality Assurance & Testing",
      description: "We integrate validation and testing practices to ensure reliability and predictable system behavior.",
      icon: <ShieldCheck className="w-6 h-6 text-teal-600" />
    }
  ];

  return (
    <section className="relative py-24 bg-gray-50 overflow-hidden">
      
      {/* Background Technical Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.04]" 
        style={{ 
            backgroundImage: 'linear-gradient(#4F46E5 1px, transparent 1px), linear-gradient(90deg, #4F46E5 1px, transparent 1px)', 
            backgroundSize: '32px 32px' 
        }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 shadow-sm mb-6">
            <Settings className="w-4 h-4 text-gray-700" />
            <span className="text-xs font-bold text-gray-800 tracking-widest uppercase">Our Capabilities</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Engineering Excellence <br />
            <span className="text-blue-600">at the Core.</span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-blue-600 pl-6">
            Our capabilities are grounded in disciplined software engineering and thoughtful system design. 
            We focus on building solutions that remain reliable as complexity grows.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center mb-6 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors duration-300">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}

          {/* Empty/Decorative Card to fill grid if needed, or leave transparent */}
          <div className="hidden lg:flex items-center justify-center p-8 opacity-50">
            <div className="text-center">
               <div className="w-16 h-1 bg-gray-200 rounded-full mx-auto mb-2"></div>
               <div className="w-8 h-1 bg-gray-200 rounded-full mx-auto"></div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}