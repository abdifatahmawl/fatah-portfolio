import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-navy-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12 transition-colors duration-300">
          Work Experience
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-navy-800 dark:to-navy-700 p-8 rounded-lg shadow-lg transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
                Software Engineer
              </h3>
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-lg transition-colors duration-300">
                2022 – 2024
              </span>
            </div>
            <p className="text-xl text-primary-700 dark:text-primary-300 font-semibold mb-6 transition-colors duration-300">
              Dahabshiil Group
            </p>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300 transition-colors duration-300">
              <li className="flex items-start">
                <span className="text-primary-600 dark:text-primary-400 mr-2">•</span>
                <span>Worked on debit and credit money operations systems.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 dark:text-primary-400 mr-2">•</span>
                <span>Developed and maintained software applications supporting financial transactions.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 dark:text-primary-400 mr-2">•</span>
                <span>Improved system reliability and performance by debugging and optimizing code.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 dark:text-primary-400 mr-2">•</span>
                <span>Collaborated with IT teams to ensure secure and efficient digital payment services.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

