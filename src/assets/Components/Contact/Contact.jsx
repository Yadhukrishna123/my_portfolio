import React, { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter, FaDribbble } from 'react-icons/fa';
import emailjs from 'emailjs-com';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    console.log(formData)
    // serviceId = service_evqkhse
    // tempId = template_gfo3uci
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill all required fields");
            return;
        }

        emailjs.send(
            "service_evqkhse",
            "template_gfo3uci",
            {
                name: formData.name,
                email: formData.email,
                subject: formData.subject,
                message: formData.message,
            },
            "OGQU8j6clb5Ago0lR"
        )
            .then(() => {
                alert("✅ Message sent successfully!");
                setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                });
            })
            .catch((error) => {
                console.error(error);
                alert("❌ Failed to send message");
            });

    };

    const contactInfo = [
        {
            icon: <FaEnvelope className="text-2xl" />,
            title: 'Email',
            value: 'yadhumv365@gmail.com',
            link: ''
        },
        {
            icon: <FaPhone className="text-2xl" />,
            title: 'Phone',
            value: '+91 8075271019',
            link: ''
        },
        {
            icon: <FaMapMarkerAlt className="text-2xl" />,
            title: 'Location',
            value: 'Kerala, Kannur',
            link: null
        }
    ];

    //   const socialLinks = [
    //     { icon: <FaLinkedin className="text-xl" />, link: '#', label: 'LinkedIn' },
    //     { icon: <FaGithub className="text-xl" />, link: '#', label: 'GitHub' },
    //     { icon: <FaTwitter className="text-xl" />, link: '#', label: 'Twitter' },
    //     { icon: <FaDribbble className="text-xl" />, link: '#', label: 'Dribbble' }
    //   ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-50 py-20 px-6">
            <div id='contact' className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-600 rounded-full text-sm font-semibold mb-4 tracking-wider">
                        GET IN TOUCH
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold text-emerald-500 mb-6">
                        Contact Me
                    </h1>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left Column - Info */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                            Let's work together!
                        </h2>
                        <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                            I'm always open to discussing product design work or partnership opportunities. Feel free to reach out through any of the channels below.
                        </p>

                        {/* Contact Cards */}
                        <div className="space-y-6 mb-12">
                            {contactInfo.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group border border-slate-100"
                                >
                                {console.log(item)}
                                    <div className="flex items-center space-x-4">
                                        <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform flex-shrink-0">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="text-sm text-slate-500 mb-1">{item.title}</div>
                                            {item.link ? (
                                                <a
                                                    href={item.link}
                                                    className="text-lg font-semibold text-slate-800 hover:text-emerald-500 transition"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <div className="text-lg font-semibold text-slate-800">
                                                    {item.value}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}

                    </div>

                    {/* Right Column - Contact Form */}
                    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-bold text-slate-800 mb-6">Send a Message</h3>
                        <div className="space-y-6">
                            {/* Name and Email Row */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your Name"
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-slate-800 placeholder-slate-400 transition"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Your Email"
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-slate-800 placeholder-slate-400 transition"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Subject"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-slate-800 placeholder-slate-400 transition"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your Message"
                                    rows="6"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-slate-800 placeholder-slate-400 transition resize-none"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                onClick={handleSubmit}
                                className="w-full px-8 py-4 bg-gradient-to-r from-emerald-400 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-emerald-400/30 transition-all duration-300 hover:scale-[1.02]"
                            >
                                Send Message
                            </button>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
}

export default Contact