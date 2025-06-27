import React from 'react'
import BlogCard from '../Components/BlogsComp/BlogCard'
import Img1 from '../assets/blog/img1.jpg'
import Img2 from '../assets/blog/img2.jpg'
import Img3 from '../assets/blog/img3.jpg'
import Img4 from '../assets/blog/img4.jpg'
import { motion } from 'framer-motion'

const BlogsData = [
  {
    id: 1,
    image: Img2,
    title: "Why Hridaan Digital Innovations is the Best Digital Marketing Company in Ghatkopar",
    description: "Very few people know that digital marketing is a game changer, and those who know it, use digital marketing services properly and more than that. Digital marketing is used in every type of business like education industry, health care, ecommerce, real estate and many other industries they are using digital marketing services to beat competitors. This said, with the advent of Internet usage, consumers now search for products and services online-to discover them, generate them, and purchase them. This state of affairs has made digital marketing a compulsion for businesses who want to remain relevant and competitive.",
    author: "Hridaan Digital",
    date: "July 13, 2024",
    tags: ["Digital Marketing", "Ghatkopar", "SEO"],
    color: "bg-gradient-to-br from-purple-500 to-pink-500"
  },
  {
    id: 2,
    image: Img1,
    title: "Top Trends in the Digital Marketing Industry for 2025: Staying Ahead",
    description: "In today's rapid business environment, the importance of a digital marketing company cannot be underestimated. Our digital marketing agency provides solutions according to the top marketing strategies of 2025, which helps brands stay on relevant strategies and rank ahead of competitors.",
    author: "Hridaan Digital",
    date: "February 8, 2025",
    tags: ["Trends", "2025", "Strategy"],
    color: "bg-gradient-to-br from-blue-500 to-teal-400"
  },
  {
    id: 3,
    image: Img3,
    title: "Your Trusted Digital Marketing Service Provider in Mumbai – Hridaan",
    description: "Millions of businesses operate in the city, but it is the establishments that foster a strong online presence- overtly or covertly- that have successfully stayed afloat. Digital marketing is the key to reaching audiences, creating awareness, and generating sales.",
    author: "Hridaan Digital",
    date: "February 7, 2025",
    tags: ["Mumbai", "Trust", "Services"],
    color: "bg-gradient-to-br from-orange-500 to-yellow-400"
  },
  {
    id: 4,
    image: Img4,
    title: "Top Digital Marketing Agency in Mumbai – Hridaan Digital Innovations",
    description: "Mumbai is the city of dreams, where a thousand commercial activities take place in almost every industry. Today, when millions are searching for products and services in the virtual world, digital presence has become an essential requirement rather than just an option.",
    author: "Hridaan Digital",
    date: "February 4, 2025",
    tags: ["Agency", "Mumbai", "Innovation"],
    color: "bg-gradient-to-br from-green-500 to-emerald-400"
  },
]

const BlogsComp = () => {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring",
        stiffness: 80,
        damping: 15
      } 
    }
  }

  const fadeIn = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1, 
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      } 
    }
  }

  return (
    <>
      <div className='bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 dark:text-white py-16 pb-20'>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Animated header */}
          <motion.div 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
            className="mb-16 text-center"
          >
            <motion.span 
              className="inline-block text-primary font-semibold mb-3 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
                Insights & Updates
              </span>
            </motion.span>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">
                Our Latest Blogs
              </span>
            </motion.h1>
            <motion.p 
              className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Discover industry insights, marketing trends, and expert advice from our team
            </motion.p>
          </motion.div>

          {/* Colorful filter tabs */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {["All", "Digital Marketing", "Trends", "SEO", "Mumbai", "Strategy"].map((tag, i) => {
              const colors = [
                'bg-gradient-to-r from-purple-500 to-pink-500',
                'bg-gradient-to-r from-blue-500 to-teal-400',
                'bg-gradient-to-r from-orange-500 to-yellow-400',
                'bg-gradient-to-r from-green-500 to-emerald-400',
                'bg-gradient-to-r from-red-500 to-pink-500',
                'bg-gradient-to-r from-indigo-500 to-purple-500'
              ];
              return (
                <motion.button
                  key={tag}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium text-white shadow-lg ${colors[i % colors.length]} transition-all`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  {tag}
                </motion.button>
              );
            })}
          </motion.div>

          {/* All Blog cards in colorful grid */}
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'
          >
            {BlogsData.map((blog, index) => (
              <motion.div 
                key={blog.id}
                variants={item}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                className="relative group overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                {/* Colorful gradient overlay */}
                <div className={`absolute inset-0 ${blog.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                
                <div className="bg-white dark:bg-gray-800 h-full flex flex-col">
                  <div className="h-48 overflow-hidden relative">
                    <motion.img 
                      src={blog.image} 
                      alt={blog.title}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8 }}
                      whileHover={{ scale: 1.1 }}
                    />
                    <div className={`absolute bottom-0 left-0 right-0 h-1 ${blog.color.replace('bg-gradient-to-br', 'bg-gradient-to-r')}`}></div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {blog.tags.map((tag, i) => (
                        <motion.span
                          key={i}
                          className={`px-3 py-1 rounded-full text-xs font-medium text-white ${i === 0 ? 'bg-purple-500' : i === 1 ? 'bg-blue-500' : 'bg-green-500'}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                    <motion.h3 
                      className="text-xl font-bold mb-3 line-clamp-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      {blog.title}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 flex-grow"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      {blog.description}
                    </motion.p>
                    <motion.div 
                      className="flex items-center justify-between mt-auto"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full ${blog.color} flex items-center justify-center mr-3`}>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-sm">{blog.author}</p>
                          <p className="text-xs text-gray-500">{blog.date}</p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`px-4 py-1.5 rounded-full text-xs font-medium text-white ${blog.color.replace('bg-gradient-to-br', 'bg-gradient-to-r')} shadow-md hover:shadow-lg transition-all`}
                      >
                        Read More
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Animated view more button */}
          <motion.div 
            className='text-center mt-16'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.button 
              className="relative px-8 py-3.5 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white font-semibold rounded-full overflow-hidden group shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ 
                scale: 1.05,
                background: "linear-gradient(to right, #ec4899, #ef4444, #f97316)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center justify-center">
                View All Posts
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default BlogsComp