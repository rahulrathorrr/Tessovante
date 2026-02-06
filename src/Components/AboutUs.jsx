import React from 'react';
import { motion } from 'framer-motion';
import { User, Rocket, Cpu, ArrowUpRight, Code2 } from 'lucide-react';

export default function AboutUs() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT COLUMN: Main Narrative */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 w-fit">
              <User className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">About Us</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              A Builder-Driven <br />
              <span className="text-blue-600">Technology Startup.</span>
            </h2>

            {/* Paragraphs */}
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                <strong className="text-gray-900">TESSOVANTE SOLUTION PRIVATE LIMITED</strong> was founded with the 
                vision of creating meaningful software products rooted in strong engineering foundations. 
                Rather than focusing only on service delivery, we operate with a 
                <span className="text-blue-700 font-medium"> product mindset</span>-designing systems that are meant to grow, adapt, and mature over time.
              </p>
              
              <p>
                As an early-stage startup, we embrace curiosity and iteration. We invest time in 
                understanding problems deeply before designing solutions, ensuring that the software 
                we build remains practical, relevant, and scalable. Our team believes that well-designed 
                systems reduce long-term complexity and unlock innovation.
              </p>

              <div className="flex items-start gap-4 p-4 bg-blue-50/50 rounded-lg border border-blue-100">
                <Cpu className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-700 italic font-medium">
                  "We are continuously refining our processes, tools, and architectures while 
                  leveraging AI-assisted development practices to enhance productivity and quality."
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Tech Image & Vision Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative md:pt-10"
          >
            {/* Background Image (Pure Tech/Code) */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group border-4 border-white">
              <img 
                // New, reliable tech image showing code and data
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" 
                alt="Software Engineering and Code" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              {/* Dark blue overlay for better contrast */}
              <div className="absolute inset-0 bg-blue-900/30 mix-blend-multiply" />
            </div>

            {/* VISION CARD (Floating overlap) */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-10 -left-6 md:-left-12 w-[90%] md:w-[85%] bg-gray-900 p-8 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-gray-800"
            >
              {/* Subtle grid on the dark card */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] rounded-xl pointer-events-none" />

              <div className="relative flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold tracking-wide uppercase text-sm">Our Vision</h3>
              </div>
              
              <p className="relative text-gray-300 text-lg md:text-xl font-light leading-relaxed">
                To evolve into a technology organization that builds <span className="text-white font-semibold">intelligent digital platforms</span> supporting modern businesses in an increasingly automated world.
              </p>

              <div className="relative mt-6 flex justify-between items-center border-t border-gray-800 pt-4">
                <Code2 className="text-gray-600 w-5 h-5" />
                <ArrowUpRight className="text-blue-400 w-6 h-6" />
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}