import React from 'react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      color: 'pastel-coral',
      skills: [
        { name: 'Angular', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'HTML5', level: 95 },
        { name: 'CSS3/SCSS', level: 85 },
        { name: 'RxJs', level: 85 },
        { name: 'Angular Material', level: 80 }
      ]
    },
    {
      title: 'Backend Development',
      color: 'pastel-turquoise',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Spring Boot', level: 85 },
        { name: 'Node.js', level: 75 },
        { name: 'Express', level: 75 },
        { name: 'REST APIs', level: 90 },
        { name: 'Microservices', level: 80 }
      ]
    },
    {
      title: 'Testing & Tools',
      color: 'pastel-peach',
      skills: [
        { name: 'JUnit', level: 85 },
        { name: 'Jest', level: 80 },
        { name: 'Git', level: 90 },
        { name: 'GitHub', level: 90 },
        { name: 'VSCode', level: 95 },
        { name: 'Postman', level: 85 }
      ]
    },
    {
      title: 'Cloud & Databases',
      color: 'pastel-sage',
      skills: [
        { name: 'AWS (S3, EC2)', level: 75 },
        { name: 'MySQL', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'MongoDB', level: 70 },
        { name: 'CI/CD', level: 75 },
        { name: 'Agile', level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4 animate-slide-up">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-pastel-coral mx-auto mb-6"></div>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise across frontend, backend, testing, and cloud technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`bg-white rounded-2xl shadow-lg p-6 animate-slide-up`}
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className={`text-xl font-semibold mb-6 text-${category.color}`}>
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-charcoal font-medium">{skill.name}</span>
                      <span className={`text-sm font-semibold text-${category.color}`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-soft-gray rounded-full h-2 overflow-hidden">
                      <div
                        className={`bg-${category.color} h-2 rounded-full transition-all duration-1000 ease-out group-hover:scale-x-105`}
                        style={{
                          width: `${skill.level}%`,
                          transformOrigin: 'left'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 animate-slide-up">
          <h3 className="text-2xl font-semibold text-charcoal mb-8 text-center">
            Additional Expertise
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Figma',
              'Splunk',
              'WCAG Accessibility',
              'Performance Tuning',
              'Copilot',
              'Cline',
              'Cursor',
              'Design Systems'
            ].map((skill, index) => (
              <div
                key={skill}
                className="bg-white rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-shadow duration-300 animate-float"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-charcoal/80 font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
