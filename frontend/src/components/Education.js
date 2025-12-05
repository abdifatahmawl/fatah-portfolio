import React from 'react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor Software Engineering',
      status: 'Expected 2026',
      institution: 'Amoud University – Faculty of Information Technology',
      period: '2023 – 2026'
    },
    {
      degree: 'High School Certificate',
      institution: 'Al Aqsa Secondary School',
      period: '2018 – 2022'
    },
    {
      degree: 'Primary & Middle School Certificate',
      institution: 'Ibnu Khaldun School',
      period: '2010 – 2018'
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-primary-50 to-white dark:from-navy-900 dark:to-navy-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12 transition-colors duration-300">
          Educational Background
        </h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="bg-white dark:bg-navy-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
                  {edu.degree}
                </h3>
                {edu.status && (
                  <span className="text-primary-600 dark:text-primary-400 font-semibold transition-colors duration-300">
                    {edu.status}
                  </span>
                )}
              </div>
              <p className="text-lg text-primary-700 dark:text-primary-300 font-semibold mb-2 transition-colors duration-300">
                {edu.institution}
              </p>
              <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
                {edu.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

