import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-navy-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12 transition-colors duration-300">
          About Me
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-primary-50 dark:bg-navy-800 p-6 rounded-lg shadow-lg transition-colors duration-300">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 transition-colors duration-300">
                Personal Details
              </h3>
              <div className="space-y-2 text-gray-700 dark:text-gray-300 transition-colors duration-300">
                <p><span className="font-semibold">Full Name:</span> Abdifatah Mawlid Hussein</p>
                <p><span className="font-semibold">Gender:</span> Male</p>
                <p><span className="font-semibold">Tel:</span> +252 63 4791732</p>
                <p><span className="font-semibold">Email:</span> abdifatahmawlidhussein01@gmail.com</p>
                <p><span className="font-semibold">Address:</span> Borama, Somaliland</p>
              </div>
            </div>
            <div className="bg-primary-50 dark:bg-navy-800 p-6 rounded-lg shadow-lg transition-colors duration-300">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 transition-colors duration-300">
                Career Objective
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                To apply my software engineering knowledge and technical expertise to develop robust, 
                efficient, and innovative software solutions. I aim to contribute to projects that enhance 
                digital services, improve system performance, and solve real-world problems, while 
                continuously advancing my skills in a dynamic tech environment.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-primary-100 to-primary-200 dark:from-navy-700 dark:to-navy-800 p-8 rounded-lg shadow-lg transition-colors duration-300">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 transition-colors duration-300">
              Profile
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed transition-colors duration-300">
              A motivated and detail-oriented software engineering student with practical experience in 
              software development, digital payment systems, and programming. Proficient in both frontend 
              and backend technologies, with strong problem-solving abilities and collaborative skills. 
              Committed to delivering high-quality software solutions and supporting team objectives in 
              professional environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

