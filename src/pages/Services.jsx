import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCameraRetro, FaBullhorn, FaChartLine, FaMailBulk, 
  FaSearch, FaUsers, FaMobileAlt, FaCode,
  FaServer, FaShieldAlt, FaRobot, FaDatabase
} from 'react-icons/fa';
import { GiNotebook } from 'react-icons/gi';
import { SlNote } from 'react-icons/sl';


  const handleServiceClick = () => {
    navigate(`/services/${service.id}`); // Using service ID in URL
  };
const servicesData = [
     
        {
            id: "Creators/Influencers",
            name: "For Creators/Influencers",
            icon: <FaCameraRetro className='text-4xl text-primary' />,
            link: "#",
            description: "Amplify your personal brand and monetize your content with strategic digital marketing.",
            backsideContent: [
                "Personal branding strategy development",
                "Content monetization consulting",
                "Audience growth tactics",
                "Sponsorship deal facilitation"
            ],
            aosDelay: "0",
            category: "marketing"
        },
        {
            name: "For Startups",
            icon: <GiNotebook className='text-4xl text-primary' />,
            link: "#",
            description: "Accelerate your brand growth with targeted digital marketing strategies.",
            backsideContent: [
                "Go-to-market strategy development",
                "Early-stage audience building",
                "Cost-effective growth hacking",
                "Investor-focused marketing materials"
            ],
            aosDelay: "300",
            category: "marketing"
        },
        {
            name: "For E-commerce",
            icon: <FaMobileAlt className='text-4xl text-primary' />,
            link: "#",
            description: "Drive traffic and increase conversions with data-driven e-commerce marketing.",
            backsideContent: [
                "Product listing optimization",
                "Shopping campaign management",
                "Abandoned cart recovery strategies",
                "Conversion rate optimization"
            ],
            aosDelay: "500",
            category: "marketing"
        },
        {
            name: "For Real Estate Agents/Agencies",
            icon: <SlNote className='text-4xl text-primary' />,
            link: "#",
            description: "Generate quality leads and boost property visibility online.",
            backsideContent: [
                "Virtual tour marketing",
                "Neighborhood-focused SEO",
                "Lead nurturing sequences",
                "Property listing syndication"
            ],
            aosDelay: "700",
            category: "marketing"
        },
        {
            name: "For Healthcare Providers",
            icon: <FaBullhorn className='text-4xl text-primary' />,
            link: "#",
            description: "Enhance patient engagement with tailored healthcare digital marketing.",
            backsideContent: [
                "HIPAA-compliant marketing solutions",
                "Patient education content strategy",
                "Online reputation management",
                "Appointment booking optimization"
            ],
            aosDelay: "0",
            category: "marketing"
        },
        {
            name: "For Small and Medium-Sized Enterprises (SMEs)",
            icon: <FaChartLine className='text-4xl text-primary' />,
            link: "#",
            description: "Scale your business with cost-effective, results-driven digital marketing.",
            backsideContent: [
                "Localized digital strategy",
                "Competitive market analysis",
                "Budget-optimized ad campaigns",
                "Performance tracking dashboards"
            ],
            aosDelay: "0",
            category: "marketing"
        },
        {
            name: "For B2B Companies",
            icon: <FaMailBulk className='text-4xl text-primary' />,
            link: "#",
            description: "Build trust and drive leads with strategic B2B digital marketing solutions.",
            backsideContent: [
                "Account-based marketing",
                "LinkedIn campaign strategy",
                "Whitepaper promotion",
                "Sales funnel optimization"
            ],
            aosDelay: "0",
            category: "marketing"
        },
        {
            name: "For Local Businesses",
            icon: <FaSearch className='text-4xl text-primary' />,
            link: "#",
            description: "Increase local visibility and customer footfall with geo-targeted campaigns.",
            backsideContent: [
                "Google My Business optimization",
                "Local directory management",
                "Community engagement strategies",
                "Hyper-local ad targeting"
            ],
            aosDelay: "0",
            category: "marketing"
        },
        {
            name: "For Educational Institutions",
            icon: <FaUsers className='text-4xl text-primary' />,
            link: "#",
            description: "Boost enrollments and brand awareness through education-focused digital strategies.",
            backsideContent: [
                "Student recruitment campaigns",
                "Alumni engagement programs",
                "Open event promotion",
                "Educational content marketing"
            ],
            aosDelay: "0",
            category: "marketing"
        }
  

  ];

const ServiceCard = ({ service }) => {
  return (
    <div className="w-full h-96 perspective-1000 group cursor-pointer">
      <div className="relative w-full h-full transition-all duration-500 transform-style-preserve-3d group-hover:rotate-y-180">
        {/* Front Side */}
        <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center justify-center backface-hidden border-2 border-emerald-100 dark:border-emerald-900">
          <div className="w-20 h-20 flex items-center justify-center bg-emerald-100 dark:bg-emerald-900 rounded-full mb-6 text-emerald-600 dark:text-emerald-300">
            {service.icon}
          </div>
          <h3 className="text-xl font-bold text-center text-gray-800 dark:text-white mb-3">
            {service.name}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            {service.description}
          </p>
          <div className="mt-4 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
            Hover to flip →
          </div>
        </div>

        {/* Back Side */}
        <div className={`absolute inset-0 rounded-xl shadow-lg p-8 flex flex-col items-center justify-center backface-hidden transform rotate-y-180 ${
          service.category === 'it' 
            ? 'bg-gradient-to-br from-emerald-700 to-emerald-900' 
            : 'bg-gradient-to-br from-emerald-600 to-emerald-800'
        } text-white`}>
          <h3 className="text-xl font-bold text-center mb-4 text-emerald-50">
            {service.name}
          </h3>
          <p className="text-center mb-6 text-emerald-100">
            {service.backsideContent}
          </p>
           <button 
      className="btn-primary"
      onClick={handleServiceClick}
    >
      {service.category === 'it' ? 'Tech Consultation' : 'Strategy Session'}
    </button>
        </div>
      </div>
    </div>
  );
};
const Services = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Our <span className="text-emerald-600">Digital Solutions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Innovative services combining technical expertise with strategic vision
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-full text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105">
            Explore All Services
            <span className="ml-2">→</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;