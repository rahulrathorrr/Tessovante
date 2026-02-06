import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, GitBranch, LayoutTemplate, Target, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MissionApproach() {
  
  const approachPoints = [
    {
      title: "System-first thinking",
      desc: "Prioritizing holistic system design over short-term feature-first development.",
      icon: <LayoutTemplate className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Clean Architecture",
      desc: "Building maintainable, scalable foundations that stand the test of time.",
      icon: <Layers className="w-6 h-6 text-indigo-600" />
    },
    {
      title: "Intelligent Automation",
      desc: "Embedding AI-driven workflows directly into the core of the system.",
      icon: <Zap className="w-6 h-6 text-violet-600" />
    },
    {
      title: "Continuous Improvement",
      desc: "Relentless refinement through data-driven experimentation and feedback.",
      icon: <GitBranch className="w-6 h-6 text-blue-500" />
    }
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      
      {/* Subtle Background Grid Pattern for "Engineering" vibe */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
        style={{ backgroundImage: 'radial-gradient(#4F46E5 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT COLUMN: OUR MISSION */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 w-fit">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">Our Mission</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Building systems that empower <span className="text-blue-600">limitless growth.</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-blue-600 pl-6">
              To build reliable, intelligent, and future-ready software systems that empower 
              businesses to grow without being limited by technology.
            </p>

            <div className="pt-4">
              <Link to={"/about"} className="text-blue-700 font-semibold text-sm tracking-wide uppercase border-b-2 border-transparent hover:border-blue-700 transition-colors">
                Read more about our vision
              </Link>
            </div>
          </motion.div>


          {/* RIGHT COLUMN: OUR APPROACH */}
          <div className="relative">
            {/* Decorative blob behind grid */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl blur-2xl opacity-50 -z-10" />

            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <h3 className="text-2xl font-bold text-gray-900">Our Approach</h3>
                <p className="text-gray-500">How we engineer excellence.</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {approachPoints.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -5 }}
                    className="p-6 bg-white rounded-xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-blue-500/10 hover:border-blue-200 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                      {/* Clone icon to change color on hover */}
                      {React.cloneElement(item.icon, { className: `w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300` })}
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}