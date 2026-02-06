import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Target, Sparkles, CheckCircle2, ArrowRight, Package, Bot } from 'lucide-react';

export default function Products() {
  
  // Animation Variant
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
              <Package className="w-4 h-4 text-blue-700" />
              <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">Our Products</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Intelligent Tools for <br />
              <span className="text-blue-600">Modern Business.</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Alongside custom systems, we are building independent software products that address 
              real-world business challenges through intelligent automation and structured system design.
            </p>
          </motion.div>
        </div>
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
        />
      </section>

      {/* 2. PRODUCT: InsightAI */}
      <section className="py-24 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
              className="lg:w-1/2 space-y-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                   <h2 className="text-3xl font-bold text-gray-900 leading-tight">Tessovante InsightAI</h2>
                   <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wide border border-blue-100">
                      Coming Soon
                   </span>
                </div>
              </div>

              <h3 className="text-xl font-medium text-blue-600">
                AI-Powered Marketing & Growth Intelligence Platform
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed">
                InsightAI is designed to help businesses understand marketing performance, customer behavior, 
                and campaign effectiveness through intelligent analysis. It consolidates data from multiple sources 
                to help teams make informed decisions.
              </p>
              
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h4 className="flex items-center gap-2 text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">
                  <Sparkles className="w-4 h-4 text-blue-500" /> Core Capabilities
                </h4>
                <ul className="space-y-4">
                  {[
                    "Campaign performance analysis",
                    "Customer behavior pattern detection",
                    "Actionable growth insights",
                    "Continuous optimization recommendations"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-base text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link to="/contact" className="inline-flex items-center gap-2 text-blue-700 font-bold hover:underline">
                  Join the Waitlist <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Image (Right Side) */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100 group">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                  alt="Data Analytics Dashboard" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. PRODUCT: LeadFlow AI */}
      <section className="py-24 overflow-hidden bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
              className="lg:w-1/2 space-y-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center border border-indigo-100 shadow-sm">
                  <Target className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                   <h2 className="text-3xl font-bold text-gray-900 leading-tight">Tessovante LeadFlow AI</h2>
                   <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-wide border border-indigo-200">
                      In Development
                   </span>
                </div>
              </div>

              <h3 className="text-xl font-medium text-indigo-600">
                AI-Driven Lead Intelligence & Sales Automation
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed">
                LeadFlow AI supports sales and growth teams by intelligently evaluating leads, prioritizing 
                opportunities, and automating repetitive sales processes. It ensures your team focuses only on 
                high-intent prospects.
              </p>
              
              <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
                <h4 className="flex items-center gap-2 text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">
                  <Bot className="w-4 h-4 text-indigo-500" /> Core Capabilities
                </h4>
                <ul className="space-y-4">
                  {[
                    "Intelligent lead scoring & qualification",
                    "Automated sales funnel workflows",
                    "Data-driven prospect prioritization",
                    "Integration-ready system design"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-base text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                 <Link to="/contact" className="inline-flex items-center gap-2 text-indigo-700 font-bold hover:underline">
                  Request Early Access <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Image (Left Side) */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200 group">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                  alt="Sales Funnel Automation" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-indigo-900/10 mix-blend-multiply" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="py-20 bg-gray-900 text-white overflow-hidden text-center">
        <div className="max-w-4xl mx-auto px-4">
           <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={fadeInUp}
           >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Have an idea for a product?</h2>
              <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                We not only build our own products but also help startups and enterprises engineer 
                their own intelligent software solutions.
              </p>
              
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/40"
              >
                Let's Build Together <ArrowRight className="w-5 h-5" />
              </Link>
           </motion.div>
        </div>
      </section>

    </div>
  );
}