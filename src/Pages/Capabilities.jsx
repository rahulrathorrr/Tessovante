import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings, Server, Layout, Database, ShieldCheck, CircuitBoard, Code2, Terminal, Cpu, ArrowRight, Layers } from 'lucide-react';

export default function Capabilities() {
  
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const capabilitiesList = [
    {
      title: "System Architecture & Design",
      description: "We design architectures that define clear interaction patterns, scalability paths, and long-term adaptability. We avoid monolithic traps by enforcing modularity from day one.",
      icon: <CircuitBoard className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Backend Engineering",
      description: "We build secure and robust backend systems that handle business logic, complex data processing, and third-party integrations with high availability.",
      icon: <Server className="w-8 h-8 text-indigo-600" />
    },
    {
      title: "Frontend Engineering",
      description: "We develop responsive, intuitive user interfaces with a focus on usability, accessibility, and performance. We ensure a seamless experience across all devices.",
      icon: <Layout className="w-8 h-8 text-violet-600" />
    },
    {
      title: "Data Processing & Management",
      description: "We design systems for efficient data storage, processing, and analysis while maintaining data integrity and security compliance.",
      icon: <Database className="w-8 h-8 text-cyan-600" />
    },
    {
      title: "Quality Assurance & Testing",
      description: "We integrate automated validation and testing practices to ensure reliability and predictable system behavior before any code hits production.",
      icon: <ShieldCheck className="w-8 h-8 text-teal-600" />
    }
  ];

  const techStack = [
    { title: "Backend Frameworks", desc: "For scalable logic", icon: <Terminal className="w-5 h-5 text-white" />, bg: "bg-blue-600" },
    { title: "Frontend Tech", desc: "For modern interfaces", icon: <Layout className="w-5 h-5 text-white" />, bg: "bg-indigo-600" },
    { title: "Databases", desc: "SQL & NoSQL Stores", icon: <Database className="w-5 h-5 text-white" />, bg: "bg-violet-600" },
    { title: "APIs & Integrations", desc: "REST & GraphQL", icon: <Layers className="w-5 h-5 text-white" />, bg: "bg-cyan-600" },
  ];

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* 1. HERO SECTION WITH NEW IMAGE */}
      <section className="relative py-24 lg:py-32 overflow-hidden flex items-center justify-center">
        
        {/* Background Image - Blue Digital Particles */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504384308090-c54be3855212?q=80&w=2070&auto=format&fit=crop" 
            alt="Digital Technology Background" 
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gray-900/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900/50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
              <Settings className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold text-blue-200 tracking-widest uppercase">Our Capabilities</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
              Engineering Excellence <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                at the Core.
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Our capabilities are grounded in disciplined software engineering and thoughtful system design. 
              We focus on building solutions that remain reliable as complexity grows.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES GRID */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilitiesList.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center mb-6 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
            
            {/* CTA Card in the Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-blue-600 p-8 rounded-2xl shadow-lg flex flex-col justify-center items-center text-center text-white"
            >
              <Cpu className="w-12 h-12 mb-4 text-blue-200" />
              <h3 className="text-xl font-bold mb-2">Need a Custom Solution?</h3>
              <p className="text-blue-100 mb-6 text-sm">We can tailor our engineering capabilities to your specific needs.</p>
              <Link to="/contact" className="px-6 py-2 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors w-full">
                Talk to Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY & ENGINEERING SECTION */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Technology Chosen for <span className="text-blue-600">Longevity.</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our technology decisions are driven by system requirements, scalability needs, and 
                long-term maintainability. We continuously refine our stack as products evolve, 
                ensuring your system never feels outdated.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {techStack.map((tech, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:border-blue-200 transition-colors">
                    <div className={`w-10 h-10 rounded-lg ${tech.bg} flex items-center justify-center shadow-md`}>
                      {tech.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{tech.title}</h4>
                      <p className="text-xs text-gray-500">{tech.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tech Image - New Reliable Image */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 aspect-square lg:aspect-auto lg:h-[500px]">
                <img 
                  // Reliable Code/Screen Image
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" 
                  alt="Software Code on Screen" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-200">
                  <div className="flex items-start gap-4">
                    <Code2 className="w-8 h-8 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900">Clean Code Promise</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        We write code that is readable, maintainable, and documented-because code is read more often than it is written.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Build with Confidence</h2>
          <p className="text-gray-400 text-lg mb-8">
            Partner with a team that treats your technology as a long-term asset, not a short-term task.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/40"
          >
            Start Engineering Your Solution <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}