import React from 'react';
import { Link } from 'react-router-dom'; // Added Link for navigation
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main CTA Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden bg-blue-600 px-6 py-16 md:px-16 md:py-20 text-center shadow-2xl shadow-blue-900/30"
        >
          
          {/* Animated Background Gradients */}
          <div className="absolute inset-0 z-0">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600 to-indigo-700" />
             <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
             <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
             
             {/* Tech Grid Pattern */}
             <div className="absolute inset-0 opacity-10" 
                style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
             />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Ready to engineer your <br className="hidden md:block" />
              <span className="text-blue-100">digital future?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl mx-auto">
              Whether you need a custom platform, intelligent automation, or a long-term technology partner, 
              we are ready to build.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              
              {/* Primary Button -> Redirects to Contact Page */}
              <Link 
                to="/contact" 
                className="group relative w-full sm:w-auto px-8 py-4 bg-white text-blue-700 font-bold rounded-xl shadow-lg hover:bg-blue-50 transition-all duration-300 hover:-translate-y-1 inline-flex items-center justify-center gap-2"
              >
                Start a Project 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              {/* Secondary Button -> Redirects to Contact Page (or can be set to mailto) */}
              <Link 
                to="/contact" 
                className="group w-full sm:w-auto px-8 py-4 bg-blue-700/50 border border-blue-400/30 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 backdrop-blur-sm inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Contact Sales
              </Link>

            </div>

            <p className="mt-8 text-sm text-blue-200/80 font-medium">
              Response time: Within 24 hours
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
}