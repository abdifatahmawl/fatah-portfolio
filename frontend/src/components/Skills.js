import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'PHP', 'JavaScript', 'Node.js', 'Python']
    },
    {
      title: 'Databases',
      skills: ['MySQL', 'Oracle', 'SQL Server', 'MongoDB']
    },
    {
      title: 'Web Development',
      skills: ['HTML', 'CSS', 'React', 'Tailwind CSS']
    },
    {
      title: 'Mobile App Development',
      skills: ['React Native', 'Swift (iOS)']
    },
    {
      title: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code', 'NetBeans', 'VMware']
    },
    {
      title: 'Soft Skills',
      skills: ['Problem-solving', 'Teamwork', 'Communication']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-primary-50 to-white dark:from-navy-900 dark:to-navy-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12 transition-colors duration-300">
          Key Skills
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-navy-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4 transition-colors duration-300">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-primary-100 dark:bg-navy-700 text-primary-700 dark:text-white rounded-full text-sm font-medium transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

