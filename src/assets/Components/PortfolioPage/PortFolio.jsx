import React from 'react'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const PortFolio = () => {
 const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      description: 'Modern shopping cart interface with seamless user experience',
      tags: ['React', 'Node.js', 'MongoDB'],
      link: '#',
      github: 'https://github.com/Yadhukrishna123/my-shope'
    },
    {
      id: 2,
      title: 'LMS Platform',
      image: 'https://media.istockphoto.com/id/1451316016/photo/lms-learning-management-system-for-lesson-and-online-education-course-application-study-e.jpg?s=170667a&w=is&k=20&c=aansSlYICt9tp5l_TxwCjtxiC7cDCKufb5uadsiLAsc=',
      description: 'A role-based LMS web application for managing courses, users, assignments, and performance in one unified dashboard.”',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tilwind css'],
      link: '#',
      github: 'https://github.com/Yadhukrishna123/LMS_web_application'
    },
   
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-50">
      {/* Portfolio Section */}
      <section id='portfolio' className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-emerald-500 mb-4">
              Portfolio
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore my recent projects showcasing web development, UI/UX design, and creative solutions
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex space-x-3">
                      <a 
                        href={project.link}
                        className="flex-1 bg-white text-slate-800 px-4 py-2 rounded-lg flex items-center justify-center space-x-2 hover:bg-emerald-500 hover:text-white transition"
                      >
                        <FaExternalLinkAlt className="text-sm" />
                        <span className="font-semibold">View</span>
                      </a>
                      <a 
                        href={project.github}
                        target='_blank'
                        rel='noopener noreferrer'
                        className="flex-1 bg-white text-slate-800 px-4 py-2 rounded-lg flex items-center justify-center space-x-2 hover:bg-emerald-500 hover:text-white transition"
                      >
                        <FaGithub />
                        <span className="font-semibold">Code</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-500 transition">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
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

export default PortFolio