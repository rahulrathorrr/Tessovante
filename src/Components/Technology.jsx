import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Database, Globe2, Terminal, Layers } from 'lucide-react';

export default function Technology() {
  
  const techAreas = [
    {
      title: "Backend Frameworks",
      desc: "For scalable logic & secure processing",
      icon: <ServerIcon />, // Custom component below
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Frontend Technologies",
      desc: "For modern, responsive interfaces",
      icon: <Smartphone className="w-6 h-6" />,
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      title: "Databases",
      desc: "Structured & unstructured data storage",
      icon: <Database className="w-6 h-6" />,
      color: "text-violet-600",
      bg: "bg-violet-50"
    },
    {
      title: "APIs & Integrations",
      desc: "For seamless interoperability",
      icon: <Globe2 className="w-6 h-6" />,
      color: "text-cyan-600",
      bg: "bg-cyan-50"
    },
    {
      title: "Development Tools",
      desc: "Monitoring, testing & optimization",
      icon: <Terminal className="w-6 h-6" />,
      color: "text-teal-600",
      bg: "bg-teal-50"
    }
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      
      {/* Background: Abstract Code Lines */}
      <div className="absolute left-0 top-0 h-full w-full overflow-hidden opacity-[0.03] pointer-events-none">
        <div className="absolute top-10 left-10 text-9xl font-mono font-bold text-blue-900 select-none">{"< />"}</div>
        <div className="absolute bottom-10 right-10 text-9xl font-mono font-bold text-blue-900 select-none">{"{ }"}</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* LEFT: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 shadow-sm mb-6">
              <Code2 className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-blue-800 tracking-widest uppercase">Technology & Engineering</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Technology Chosen for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Longevity.
              </span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our technology decisions are driven by system requirements, scalability needs, and 
              long-term maintainability. We continuously refine our stack as products evolve, 
              ensuring that we are never locked into obsolete tools.
            </p>

            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
              <h4 className="flex items-center gap-2 font-bold text-gray-900 mb-2">
                <Layers className="w-5 h-5 text-blue-600" />
                Adaptive Stack Strategy
              </h4>
              <p className="text-sm text-gray-600">
                We don't chase trends. We choose proven technologies that offer the best balance 
                between performance, security, and developer experience.
              </p>
            </div>
          </motion.div>

          {/* RIGHT: Tech Stack Cards */}
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {techAreas.map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className={`p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 flex items-start gap-4 ${index === 4 ? 'sm:col-span-2' : ''}`}
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${area.bg} flex items-center justify-center ${area.color}`}>
                    {area.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{area.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{area.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Simple Server Icon Component for clearer JSX above
function ServerIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  )
}