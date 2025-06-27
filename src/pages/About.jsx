import React from 'react';
import deepikaProfile from '../assets/persons/deepika.webp'
import krantiProfile from '../assets/persons/kranti.webp'
import prateekProfile from '../assets/persons/prateek.webp'
import Logo1 from '../assets/BrandLogo/Brand4.webp'
import Logo2 from '../assets/BrandLogo/Brand5.webp'
import Logo3 from '../assets/BrandLogo/Brand6.webp'

import { motion } from 'framer-motion';
import { FaLightbulb, FaChartLine, FaUsers, FaHandshake, FaRocket, FaAward } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


const About = () => {
  // Using hridaandigital.com's exact green colors
  const brandColors = {
    primary: 'bg-[#1A5C3A]',       // Dark emerald green
    primaryLight: 'bg-[#2D7D5A]',  // Medium green
    primaryLighter: 'bg-[#4CAF50]', // Bright green (accent)
    textPrimary: 'text-[#1A5C3A]',
    textPrimaryLight: 'text-[#2D7D5A]'
  };
       const aboutItems = [
    {
      id: 1,
      icon: <FaLightbulb />,
      title: "Our Mission",
      description: "To deliver innovative digital solutions that help businesses thrive in the digital landscape through creativity and technology."
    },
    {
      id: 2,
      icon: <FaChartLine />,
      title: "Our Vision",
      description: "To be the leading digital agency recognized for transforming businesses through cutting-edge digital experiences."
    },
    {
      id: 3,
      icon: <FaUsers />,
      title: "Our Team",
      description: "A passionate team of designers, developers, and strategists dedicated to delivering exceptional results for our clients."
    }
  ];

  
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900" aria-labelledby="about-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 
            id="about-heading"
            className="text-4xl font-bold text-gray-800 dark:text-white mb-4" 
            data-aos="fade-up"
          >
            About Our Digital Agency
          </h1>
          <p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto" 
            data-aos="fade-up" 
            data-aos-delay="100"
          >
            We transform ideas into remarkable digital experiences that drive business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutItems.map((item, index) => (
            <div 
              key={item.id}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-aos="fade-up"
              data-aos-delay={200 + (index * 100)}
            >
              <div className="text-primary text-4xl mb-4" aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 dark:text-white">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center" data-aos="fade-up" data-aos-delay="500">
          <button 
            className="btn-primary px-8 py-3 text-lg hover:bg-primary-dark transition-colors duration-300"
            aria-label="Learn more about our agency"
          >
            Learn More About Us
          </button>
        </div>
      </div>
    </section>
  

  const aboutData = [
    {
      icon: <FaLightbulb className="text-4xl" />,
      title: "Innovation",
      description: "We constantly push boundaries to deliver cutting-edge solutions."
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: "Growth",
      description: "We help businesses scale through strategic digital transformation."
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Collaboration",
      description: "We work closely with clients to understand their unique needs."
    },
    {
      icon: <FaHandshake className="text-4xl" />,
      title: "Partnership",
      description: "We build long-term relationships based on trust and results."
    }
  ];

  const testimonials = [
    {
      logo: Logo1 ,
      quote: "Hridaan Digital Innovations has significantly boosted our online presence with their expert social media and SEO strategies.",
      author: "Deepika Kapoor",
      role: "Co-Founder",
      company: "Enchantess",
      profilePic: deepikaProfile
    },
    {
      logo: Logo2,
      quote: "Hridaan Digital Innovations helped us generate quality leads and improve our online visibility.",
      author: "Kranti Jamdar",
      role: "Founder",
      company: "earthlab",
      profilePic: krantiProfile
    },
    {
      
      logo: Logo3,
      quote: "The tailored digital marketing strategies have increased our enrollments and brand visibility.",
      author: "Pratik Kale",
      role: "Founder",
      company: "OWE TRADE Alcademy",
      profilePic: prateekProfile
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className={`relative py-20 ${brandColors.primary} text-white overflow-hidden`}>
        {/* Floating decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-white animate-float1"></div>
          <div className="absolute top-1/3 right-1/5 w-12 h-12 rounded-full bg-white animate-float2"></div>
          <div className="absolute bottom-1/4 right-1/3 w-10 h-10 rounded-full bg-white animate-float3"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About Our Digital Agency
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Transforming businesses through innovative digital solutions since 2015
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 clip-path-wave"></div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Founded in 2015, we started as a small team of passionate digital enthusiasts.
              </p>
              <div className="flex items-center space-x-4">
                <div className={`${brandColors.primaryLight} bg-opacity-20 p-4 rounded-lg`}>
                  <FaRocket className={`${brandColors.textPrimaryLight} text-3xl`} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                    250+ Projects
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Successfully delivered
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800" 
                  alt="Our team working" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-8">
                  <div>
                    <FaAward className="text-yellow-400 text-4xl mb-2" />
                    <h3 className="text-white text-xl font-bold">Award Winning Agency</h3>
                    <p className="text-white/80">Recognized for excellence in digital innovation</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl font-bold text-gray-800 dark:text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Our Core Values
            </motion.h2>
            <div className={`w-20 h-1 ${brandColors.primary} mx-auto`}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutData.map((item, index) => (
              <motion.div 
                key={index}
                className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`${brandColors.textPrimary} mb-4`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl font-bold text-gray-800 dark:text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Client Testimonials
            </motion.h2>
            <div className={`w-20 h-1 ${brandColors.primary} mx-auto`}></div>
          </div>

          <div className="max-w-5xl mx-auto">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
              autoplay={{ delay: 6000 }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              className="pb-12"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                  <motion.div 
                    className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md h-full border-t-4 border-[#1A5C3A]"
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex justify-center mb-4 h-16">
                      <img src={testimonial.logo} alt={testimonial.company} className="h-full object-contain" />
                    </div>
                    <blockquote className="text-gray-600 dark:text-gray-300 mb-6 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center mt-auto">
                      <div className="mr-4">
                        <img src={testimonial.profilePic} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover border-2 border-[#1A5C3A]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white">{testimonial.author}</p>
                        <p className={`text-sm ${brandColors.textPrimary}`}>{testimonial.role}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.company}</p>
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 ${brandColors.primary} text-white relative overflow-hidden`}>
        {/* Floating decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-white animate-float1"></div>
          <div className="absolute top-1/3 right-1/5 w-12 h-12 rounded-full bg-white animate-float2"></div>
          <div className="absolute bottom-1/4 right-1/3 w-10 h-10 rounded-full bg-white animate-float3"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h2 
            className="text-3xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to <span className="text-emerald-300">Transform</span> Your Business?
          </motion.h2>
          
          <motion.p 
            className="text-xl mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Let's create something extraordinary together. Our team is ready to bring your vision to life.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <button 
              className={`
                relative overflow-hidden group
                bg-white text-[#1A5C3A] hover:text-white px-8 py-4 
                rounded-xl font-semibold transition-all duration-500
                border-2 border-white shadow-lg hover:shadow-xl
                min-w-[180px]
              `}
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-[#1A5C3A] transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
            </button>

            <button 
              className={`
                relative overflow-hidden group
                bg-transparent text-white hover:text-[#1A5C3A] px-8 py-4 
                rounded-xl font-semibold transition-all duration-500
                border-2 border-white shadow-lg hover:shadow-xl
                min-w-[180px]
              `}
            >
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-white transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Add to your global CSS */}
      <style jsx global>{`
        .clip-path-wave {
          clip-path: polygon(0 0, 100% 0, 100% 50%, 0 100%);
        }
        @keyframes float1 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(15px) translateX(-15px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(-10px); }
        }
        .animate-float1 { animation: float1 8s ease-in-out infinite; }
        .animate-float2 { animation: float2 10s ease-in-out infinite; }
        .animate-float3 { animation: float3 12s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default About;