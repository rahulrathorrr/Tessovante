import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ChevronRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">
      
      {/* Background Image - Clean White/Grey Tech Abstract */}
      <div className="absolute inset-0 z-0">
        <img 
          // High-key tech background (White/Grey Network)
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
          alt="Tech Background" 
          className="w-full h-full object-cover opacity-10 filter grayscale contrast-125"
        />
        {/* White Gradient Overlay to fade the image into the background */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Top Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-8 shadow-sm"
        >
          <Activity className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">
            Engineering Excellence
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-tight mb-6"
        >
          Thoughtfully Engineering the <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600">
            Intelligent Systems
          </span>
        </motion.h1>

        {/* Company Name Sub-header */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl font-bold text-gray-800 mb-6 tracking-wide"
        >
          TESSOVANTE SOLUTION PRIVATE LIMITED
        </motion.h2>

        {/* Description Text */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-3xl mx-auto space-y-4 text-gray-600 text-base md:text-lg leading-relaxed mb-10"
        >
          <p>
            An early-stage IT startup focused on building modern software systems that combine 
            strong engineering practices with intelligent, AI-assisted workflows. We design and 
            develop software products and platforms that help businesses operate more efficiently, 
            understand their data better, and scale with confidence.
          </p>
          <p className="hidden md:block">
            As a young technology company, our focus is on learning, experimentation, and building 
            from first principles. Every solution we create is treated as a long-term system rather 
            than a short-term delivery.
          </p>
          <p className="text-sm md:text-base text-blue-700 italic font-medium bg-blue-50/50 p-2 rounded-lg">
            Integrating AI into internal workflows to improve decision-making and automate repetitive tasks.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to={"/contact"} className="group relative px-8 py-3.5 rounded-lg bg-gray-900 text-white font-semibold shadow-xl shadow-gray-900/20 overflow-hidden transition-all hover:scale-105 active:scale-95">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center justify-center gap-2">
              Start Building 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          
          <Link to={"/capabilities"} className="px-8 py-3.5 rounded-lg bg-white border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all hover:scale-105 active:scale-95 shadow-sm flex items-center justify-center gap-2 group">
            Explore Capabilities
            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-900 transition-colors" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}