import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Bot, Workflow, Globe, CheckCircle2, Cpu, ArrowRight } from 'lucide-react';

export default function WhatWeCreate() {
  
  const services = [
    {
      title: "Custom Software Platforms",
      description: "We design and develop tailored software platforms aligned with specific business or operational needs. This includes architecture planning, core system development, and long-term maintainability.",
      icon: <Layers className="w-8 h-8 text-white" />,
      gradient: "from-blue-600 to-indigo-600",
      listTitle: "Key Focus Areas:",
      list: [
        "Modular and extensible architecture",
        "Clear separation of concerns",
        "Maintainable and readable codebases",
        "Scalable system design"
      ]
    },
    {
      title: "Automation-Centric Applications",
      description: "We build applications that embed automation into daily workflows to reduce manual effort and increase consistency.",
      icon: <Workflow className="w-8 h-8 text-white" />,
      gradient: "from-indigo-600 to-violet-600",
      listTitle: "Automation Solutions Include:",
      list: [
        "Workflow orchestration engines",
        "Automated task and rule execution",
        "Data processing pipelines",
        "System-to-system communication tools"
      ]
    },
    {
      title: "AI-Assisted Software Components",
      description: "We integrate practical AI capabilities into software systems to support smarter decisions, predictive insights, and content generation. Our focus is on usable intelligence that enhances productivity rather than unnecessary complexity.",
      icon: <Bot className="w-8 h-8 text-white" />,
      gradient: "from-violet-600 to-fuchsia-600",
      list: null 
    },
    {
      title: "Web & Platform Development",
      description: "We create modern, performance-oriented web platforms designed to support multi-user environments, evolving features, and secure access control.",
      icon: <Globe className="w-8 h-8 text-white" />,
      gradient: "from-blue-500 to-cyan-500",
      list: null
    }
  ];

  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      
      {/* Background Tech Pattern (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: 'linear-gradient(#4F46E5 1px, transparent 1px), linear-gradient(to right, #4F46E5 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-200 shadow-sm mb-6">
            <Cpu className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">What We Create</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Software Systems Designed to <span className="text-blue-600">Evolve.</span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            We specialize in designing and developing software systems that are structured for long-term growth. 
            Our work goes beyond application development and focuses on building <span className="font-semibold text-gray-800">cohesive digital ecosystems</span> where components interact seamlessly.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-2xl hover:border-blue-300 transition-all duration-300 flex flex-col h-full"
            >
              {/* Icon Box */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              {/* Feature List (if exists) */}
              {service.list && (
                <div className="mt-auto bg-gray-50 rounded-xl p-5 border border-gray-100 group-hover:bg-blue-50/30 group-hover:border-blue-100 transition-colors">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                     {service.listTitle}
                  </h4>
                  <ul className="space-y-2">
                    {service.list.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
             
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}