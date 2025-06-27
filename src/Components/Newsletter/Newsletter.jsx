import React from 'react';

const Newsletter = () => {
  return (
    <section className="bg-gray-100 dark:bg-gray-900 py-10 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md dark:shadow-lg transition-all duration-300">
          
          <div className="text-center md:text-left">
            <h6 className="text-blue-500 dark:text-blue-300 text-sm font-medium uppercase mb-2">
              Let's Work
            </h6>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
              Explore the <span className="text-green-600 dark:text-green-400 font-bold">hidden</span> ideas and subscribe!
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 w-full sm:w-64 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button className="btn-primary">
              Subscribe Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Newsletter;
