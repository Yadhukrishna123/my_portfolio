import React from 'react'
import { FaReact, FaNode, FaDatabase, FaMobileAlt, FaCloud, FaCode, FaServer, FaPalette, FaRocket, FaShieldAlt, FaCog, FaChartLine } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaReact className="text-5xl" />,
      title: 'Frontend Development',
      description: 'Create modern, responsive interfaces using React, Next.js, Vue, and cutting-edge web technologies.',
      gradient: 'from-emerald-400 to-emerald-500',
      bgColor: 'bg-emerald-500',
      technologies: ['React', 'Next.js', 'Bootstrap', 'Tailwind CSS']
    },
    {
      icon: <FaServer className="text-5xl" />,
      title: 'Backend Development',
      description: 'Build scalable server-side applications with Node.js, Express, Django, and RESTful APIs.',
      gradient: 'from-slate-100 to-slate-200',
      bgColor: 'bg-slate-100',
      textColor: 'text-slate-700',
      technologies: ['Node.js', 'Express', 'JSON WEB TOKEN', 'REST APIs']
    },
    {
      icon: <FaDatabase className="text-5xl" />,
      title: 'Database Design',
      description: 'Design and optimize databases using MongoDB, PostgreSQL, MySQL, and modern data solutions.',
      gradient: 'from-slate-100 to-slate-200',
      bgColor: 'bg-slate-100',
      textColor: 'text-slate-700',
      technologies: ['MongoDB', 'MySQL',]
    },
   
    
    {
      icon: <FaCode className="text-5xl" />,
      title: 'Code Architecture',
      description: 'Design clean, maintainable code architecture with best practices and modern design patterns.',
      gradient: 'from-slate-100 to-slate-200',
      bgColor: 'bg-slate-100',
      textColor: 'text-slate-700',
      technologies: ['Clean Code', 'Design Patterns', 'SOLID', 'Testing']
    }
  ];

  const additionalServices = [
    { icon: <FaPalette />, title: 'Web Design', description: 'Beautiful, intuitive user interfaces' },
    { icon: <FaRocket />, title: 'Performance Optimization', description: 'Fast, efficient applications' },
    { icon: <FaShieldAlt />, title: 'Security', description: 'Secure, protected systems' },
    { icon: <FaCog />, title: 'API Development', description: 'Robust, scalable APIs' },
    { icon: <FaChartLine />, title: 'Analytics Integration', description: 'Data-driven insights' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
    

      {/* Services Grid */}
      <section id="services" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`${service.bgColor || 'bg-white'} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group`}
              >
                <div className={`w-20 h-20 ${service.bgColor === 'bg-emerald-500' ? 'bg-white' : 'bg-emerald-500'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <div className={service.bgColor === 'bg-emerald-500' ? 'text-emerald-500' : 'text-white'}>
                    {service.icon}
                  </div>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${service.textColor || 'text-white'}`}>
                  {service.title}
                </h3>
                <p className={`${service.textColor === 'text-slate-700' ? 'text-slate-600' : 'text-emerald-50'} mb-6 leading-relaxed`}>
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className={`px-3 py-1 ${service.bgColor === 'bg-emerald-500' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-600'} rounded-full text-sm font-medium`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Additional Expertise
            </h2>
            <p className="text-lg text-slate-600">
              More ways I can help elevate your project
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group border border-slate-100"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-xl flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform flex-shrink-0">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    
    
     

     
    </div>
  );
}

export default Services