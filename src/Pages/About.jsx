import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Zap, Search, ArrowRight, Code2, Users, Cpu } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">Who We Are</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              We are <span className="text-blue-600">Builders</span> at Heart.
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Tessovante Solution Private Limited is an early-stage IT startup focused on 
              engineering excellence. We don't just write code; we architect systems that grow.
            </p>
          </motion.div>
        </div>
        
        {/* Background Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
        />
      </section>

      {/* 2. MAIN NARRATIVE & IMAGE SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-gray-900">
                A Builder-Driven Technology Startup
              </h2>
              
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded with the vision of creating meaningful software products rooted in strong 
                  engineering foundations. Rather than focusing only on service delivery, we operate with a 
                  <span className="text-blue-700 font-medium"> product mindset</span>-designing systems that are meant to grow, adapt, and mature over time.
                </p>
                <p>
                  As an early-stage startup, we embrace curiosity and iteration. We invest time in 
                  understanding problems deeply before designing solutions, ensuring that the software 
                  we build remains practical, relevant, and scalable.
                </p>
                <p className="border-l-4 border-blue-600 pl-4 italic text-gray-700 bg-gray-50 py-2">
                  "Our team believes that well-designed systems reduce long-term complexity and unlock innovation."
                </p>
              </div>
            </motion.div>

            {/* Tech Image */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-gray-100 aspect-[4/3] group">
                <img 
                  // High quality Tech/Collaboration Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                  alt="Engineering Team Collaborating" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Code2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Focus</p>
                  <p className="text-gray-900 font-bold">Engineering First</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. VISION & MISSION CARDS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To build reliable, intelligent, and future-ready software systems that empower 
                businesses to grow without being limited by technology. We aim to remove the 
                friction between idea and execution.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-blue-600 p-10 rounded-2xl border border-blue-500 shadow-lg shadow-blue-900/20 text-white"
            >
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-blue-100 leading-relaxed">
                To evolve into a technology organization that builds intelligent digital platforms 
                supporting modern businesses in an increasingly automated world.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. CORE VALUES / PHILOSOPHY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Philosophy</h2>
            <p className="text-gray-600">How we approach every problem we solve.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Curiosity & Iteration",
                desc: "We invest time in understanding problems deeply. We believe the first solution is rarely the best one, so we iterate relentlessly.",
                icon: <Search className="w-6 h-6 text-blue-600" />
              },
              {
                title: "System-First Thinking",
                desc: "We don't build features in isolation. We design cohesive ecosystems where every component interacts seamlessly.",
                icon: <Cpu className="w-6 h-6 text-indigo-600" />
              },
              {
                title: "Intelligent Automation",
                desc: "We actively integrate AI into our workflows to improve decision-making, automate tasks, and accelerate development.",
                icon: <Zap className="w-6 h-6 text-violet-600" />
              }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-gray-50 rounded-xl hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to build something meaningful?
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Whether you are looking for a technology partner or want to join a team 
            that values engineering depth, we'd love to hear from you.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}