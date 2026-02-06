import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers, Server, Database, Globe, Terminal, Cpu, ArrowRight, Code2 } from 'lucide-react';

export default function Stack() {
  
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const techAreas = [
    {
      title: "Backend Frameworks",
      description: "For scalable logic. We utilize robust environments that ensure high performance and secure data processing.",
      icon: <Server className="w-8 h-8 text-white" />,
      gradient: "from-blue-500 to-blue-600"
    },
    {
      title: "Frontend Technologies",
      description: "For modern interfaces. Building responsive, accessible, and high-performance UIs that work seamlessly across devices.",
      icon: <Layers className="w-8 h-8 text-white" />,
      gradient: "from-indigo-500 to-indigo-600"
    },
    {
      title: "Databases",
      description: "For structured and unstructured data. Optimized storage solutions ensuring data integrity and fast retrieval.",
      icon: <Database className="w-8 h-8 text-white" />,
      gradient: "from-violet-500 to-violet-600"
    },
    {
      title: "APIs & Integrations",
      description: "For integrations and interoperability. designing RESTful and GraphQL APIs that allow systems to talk effortlessly.",
      icon: <Globe className="w-8 h-8 text-white" />,
      gradient: "from-cyan-500 to-cyan-600"
    },
    {
      title: "Development Tools",
      description: "For monitoring, testing, and optimization. CI/CD pipelines and observability tools to maintain system health.",
      icon: <Terminal className="w-8 h-8 text-white" />,
      gradient: "from-teal-500 to-teal-600"
    }
  ];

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
              <Cpu className="w-4 h-4 text-blue-700" />
              <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">Technology & Engineering</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Technology Chosen for <br />
              <span className="text-blue-600">Longevity.</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We don't just pick the newest tools; we pick the right ones. Our decisions are driven 
              by system requirements, scalability needs, and long-term maintainability.
            </p>
          </motion.div>
        </div>
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />
      </section>

      {/* 2. PHILOSOPHY & IMAGE SECTION */}
      <section className="py-24 bg-white">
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
              <h2 className="text-3xl font-bold text-gray-900">
                Driven by Architecture, <br /> Not Hype.
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our technology decisions are driven by system requirements, scalability needs, and 
                long-term maintainability. We continuously refine our stack as products evolve.
              </p>
              <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-start gap-3">
                  <Code2 className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-bold text-blue-900 text-sm uppercase tracking-wide mb-1">Our Commitment</h4>
                    <p className="text-blue-800/80 text-sm">
                      We ensure that every line of code contributes to a stable, secure, and scalable foundation.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tech Image */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100 aspect-video group">
                <img 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" 
                  alt="Software Code and Engineering" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. CORE TECHNOLOGY AREAS GRID */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Technology Areas</h2>
            <p className="text-gray-600">The pillars of our engineering stack.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-200"
              >
                {/* Icon Box with Gradient */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${area.gradient} flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {area.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {area.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {area.description}
                </p>
              </motion.div>
            ))}

            {/* Empty space filler for visual balance on large screens if needed, 
                or we can center the last item using CSS grid logic. 
                Here, 5 items usually leave one blank space in a 3-col grid. 
                We can add a 'Future Tech' card or leave it. 
                Let's add a simple "And More..." card. */}
            
          </div>

        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="py-20 bg-white text-center border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Build with a Solid Foundation</h2>
          <p className="text-gray-600 text-lg mb-8">
            Don't let technical debt slow you down. Let's engineer a solution that lasts.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20"
          >
            Discuss Your Tech Stack <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}