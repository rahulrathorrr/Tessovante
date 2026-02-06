import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers, Bot, Workflow, Globe, CheckCircle2, ArrowRight, Cpu, Code2 } from 'lucide-react';

export default function WhatWeBuild() {
  
  // Animation variants for scroll reveal
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 mb-6">
              <Code2 className="w-4 h-4 text-blue-700" />
              <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">What We Build</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Software Systems Designed to <span className="text-blue-600">Evolve.</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We specialize in designing and developing software systems that are structured for long-term growth. 
              Our work goes beyond application development-we build cohesive digital ecosystems.
            </p>
          </motion.div>
        </div>
        
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />
      </section>

      {/* 2. SECTION: Custom Software Platforms */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
              className="lg:w-1/2 space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <Layers className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Custom Software Platforms</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We design and develop tailored software platforms aligned with specific business or operational needs. 
                This covers everything from high-level architecture planning to core system development and long-term maintainability.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Key Focus Areas</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Modular architecture",
                    "Clear separation of concerns",
                    "Maintainable codebases",
                    "Scalable system design"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
                  alt="Custom Software Architecture" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. SECTION: Automation-Centric Applications */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
              className="lg:w-1/2 space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                <Workflow className="w-6 h-6 text-indigo-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Automation-Centric Applications</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We build applications that embed automation into daily workflows to reduce manual effort 
                and increase consistency. We turn repetitive tasks into reliable, automated pipelines.
              </p>
              
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Automation Solutions</h4>
                <ul className="space-y-3">
                  {[
                    "Workflow orchestration engines",
                    "Automated task and rule execution",
                    "Data processing pipelines",
                    "System-to-system communication tools"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=2070&auto=format&fit=crop" 
                  alt="Automation Workflows" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. SECTION: AI-Assisted Components */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
              className="lg:w-1/2 space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-violet-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">AI-Assisted Software Components</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We integrate practical AI capabilities into software systems to support smarter decisions, 
                predictive insights, and content generation.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our focus is on <span className="font-semibold text-gray-900">usable intelligence</span> that 
                enhances productivity rather than unnecessary complexity.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop" 
                  alt="Artificial Intelligence Integration" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-violet-500/10 mix-blend-overlay" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 5. SECTION: Web & Platform Development */}
      <section className="py-20 bg-gray-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={fadeInUp}
           >
              <div className="inline-block p-3 bg-blue-600 rounded-full mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Web & Platform Development</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
                We create modern, performance-oriented web platforms designed to support multi-user environments, 
                evolving features, and secure access control.
              </p>
              
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Start Your Project <ArrowRight className="w-5 h-5" />
              </Link>
           </motion.div>
        </div>
      </section>

    </div>
  );
}
