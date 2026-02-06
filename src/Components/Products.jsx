import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Target, CheckCircle2, Package, Sparkles, ArrowRight } from 'lucide-react';

export default function Products() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      
      {/* Background Decor: Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-50 rounded-full blur-3xl opacity-60 -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-indigo-50 rounded-full blur-3xl opacity-60 -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 shadow-sm mb-6">
            <Package className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">Our Products</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Focused Digital Products <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Under Active Development.
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            Alongside custom systems, we are building independent software products that address 
            real-world business challenges through intelligent automation and structured system design.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* PRODUCT 1: InsightAI */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="group relative bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-blue-900/10 hover:border-blue-300 transition-all duration-300 flex flex-col"
          >
            {/* Top Banner Gradient */}
            <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500" />
            
            <div className="p-8 flex-grow flex flex-col">
              {/* Header Icon & Title */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <BarChart3 className="w-7 h-7" />
                </div>
                {/* Status Badge */}
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-wide border border-blue-200">
                  Coming Soon
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-1">Tessovante InsightAI</h3>
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-4">
                AI-Powered Marketing & Growth Intelligence
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                InsightAI is designed to help businesses understand marketing performance, customer behavior, 
                and campaign effectiveness through intelligent analysis. It consolidates data to help teams 
                make informed decisions.
              </p>

              {/* Core Capabilities Box */}
              <div className="mt-auto bg-gray-50/80 rounded-2xl p-6 border border-gray-100 group-hover:bg-blue-50/40 transition-colors">
                <h4 className="flex items-center gap-2 text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">
                  <Sparkles className="w-4 h-4 text-blue-500" /> Core Capabilities
                </h4>
                <ul className="space-y-3">
                  {[
                    "Campaign performance analysis",
                    "Customer behavior pattern detection",
                    "Actionable growth insights",
                    "Continuous optimization recommendations"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-2 border-t border-gray-100">
                 <p className="text-xs text-gray-400 italic">
                   Focuses on clarity and usability for informed action.
                 </p>
              </div>
            </div>
          </motion.div>

          {/* PRODUCT 2: LeadFlow AI */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="group relative bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-indigo-900/10 hover:border-indigo-300 transition-all duration-300 flex flex-col"
          >
            {/* Top Banner Gradient */}
            <div className="h-2 bg-gradient-to-r from-indigo-600 to-purple-600" />
            
            <div className="p-8 flex-grow flex flex-col">
              {/* Header Icon & Title */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <Target className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-wide border border-indigo-200">
                  In Development
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-1">Tessovante LeadFlow AI</h3>
              <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-4">
                AI-Driven Lead Intelligence & Sales Automation
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                LeadFlow AI supports sales and growth teams by intelligently evaluating leads, prioritizing 
                opportunities, and automating repetitive processes, ensuring focus on high-intent prospects.
              </p>

              {/* Core Capabilities Box */}
              <div className="mt-auto bg-gray-50/80 rounded-2xl p-6 border border-gray-100 group-hover:bg-indigo-50/40 transition-colors">
                <h4 className="flex items-center gap-2 text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">
                  <Sparkles className="w-4 h-4 text-indigo-500" /> Core Capabilities
                </h4>
                <ul className="space-y-3">
                  {[
                    "Intelligent lead scoring & qualification",
                    "Automated sales funnel workflows",
                    "Data-driven prospect prioritization",
                    "Integration-ready system design"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

               <div className="pt-6 mt-2 border-t border-gray-100">
                 <p className="text-xs text-gray-400 italic">
                   Designed to evolve with transparency and control.
                 </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
