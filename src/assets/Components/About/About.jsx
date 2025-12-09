import React from 'react'
import { FaReact, FaNode, FaAws, FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCode, FaLaptopCode, FaRocket } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiRedux } from 'react-icons/si';
import { IoLogoJavascript } from "react-icons/io5";
import { FaBootstrap } from "react-icons/fa6";


const About = () => {
    const stats = [
        { number: '16+', label: 'Years of Experience', icon: <FaLaptopCode /> },
        { number: '215+', label: 'Projects Completed', icon: <FaCode /> },
        { number: '97+', label: 'Happy Clients', icon: <FaRocket /> }
    ];

    const skills = [
        { name: 'React', icon: <FaReact />, color: 'text-cyan-400' },
        { name: 'Node.js', icon: <FaNode />, color: 'text-green-500' },
        { name: 'Next.js', icon: <SiNextdotjs />, color: 'text-white' },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
        { name: 'MongoDB', icon: <SiMongodb />, color: 'text-green-500' },
        { name: 'Java script', icon: <IoLogoJavascript />, color: 'text-yellow-500' },
        { name: 'Bootstrap', icon: <FaBootstrap />, color: 'text-blue-500' },
        { name: 'Redux', icon: <SiRedux />, color: 'text-blue-500' },


    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-50">

            {/* About Section */}
            <section id="about" className="pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left - Image and Stats */}
                        <div className="relative">
                            <div className="relative z-10">
                                <img
                                    src="https://res.cloudinary.com/dnqlt6cit/image/upload/v1765216733/x6wn5hxz3sdpjchxuecu.jpg"
                                    alt="Alex Walker"
                                    className="rounded-2xl shadow-2xl w-full"
                                />

                            </div>


                        </div>

                        {/* Right - Content */}
                        <div>
                            <div className="text-slate-500 text-sm font-semibold tracking-wider mb-4">
                                LET ME INTRODUCE MYSELF
                            </div>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-emerald-500">
                                About me
                            </h1>
                            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-slate-800">
                                A story of hardwork and perseverance.
                            </h2>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                I'm Yadhu krishna, a Full Stack Developer with a passion for creating exceptional digital experiences. With expertise in both frontend and backend technologies, I bring ideas to life through clean code and elegant solutions.
                            </p>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                My journey in web development started over 3 years ago, and I've had the privilege of working with startups, agencies, and enterprise clients. I specialize in React, Node.js, Next.js, and modern cloud architectures.
                            </p>

                            {/* Skills Grid */}
                            <div className="mb-8">
                                <h3 className="text-xl font-semibold mb-4 text-slate-800">Tech Stack</h3>
                                <div className="flex flex-wrap gap-4">
                                    {skills.map((skill, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-emerald-400 hover:shadow-md transition"
                                        >
                                            <span className={`text-2xl ${skill.color}`}>{skill.icon}</span>
                                            <span className="text-slate-700">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default About