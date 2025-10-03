import React from 'react';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: 'Visa',
      position: 'Sr. Software Engineer',
      period: 'Aug 2019 – Oct 2024',
      location: 'Austin, TX',
      achievements: [
        'Led frontend modernization of business applications by migrating legacy UIs to Angular + TypeScript, creating faster, responsive single-page applications',
        'Built highly reusable, accessible UI components following Atomic Design principles',
        'Integrated backend APIs using RxJs improving UI responsiveness by 35%',
        'Developed backend services using Spring Boot, powering customer onboarding and rule management tools',
        'Used Figma specs and design systems to implement pixel-perfect frontend features',
        'Introduced frontend performance optimizations including lazy loading, code splitting, and caching'
      ],
      technologies: ['Angular', 'TypeScript', 'Spring Boot', 'Java', 'REST APIs', 'Git', 'Jenkins', 'AWS']
    },
    {
      company: 'Cognizant',
      position: 'Associate Engineer',
      period: 'Mar 2019 – Aug 2019',
      location: 'Charlotte, NC',
      achievements: [
        'Developed micro-services architecture using Spring Boot for US Bank',
        'Built frontend UI features using Angular integrated with Java backend for banking tools',
        'Created secure REST APIs using Spring Boot, integrated seamlessly into frontend flows',
        'Improved test coverage using Jest'
      ],
      technologies: ['Angular', 'Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Git']
    },
    {
      company: 'Capgemini',
      position: 'Sr. Software Engineer',
      period: 'Oct 2012 – Jan 2015',
      location: 'Mumbai',
      achievements: [
        'Developed a claim and settlement tracker. This involved managing user access, implementing role-based controls, and building a secure RESTful API for seamless integration',
        'Integrated charts and data visualizations using Chart.js and D3 for admin tools',
        'Built robust authentication mechanisms and responsive UI with custom CSS',
        'Utilized JUnit to create comprehensive test suites, ensuring application stability and functionality'
      ],
      technologies: ['Java', 'Spring MVC', 'JSP', 'JavaScript', 'jQuery', 'Chart.js', 'MySQL', 'JUnit']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4 animate-slide-up">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-pastel-coral mx-auto mb-6"></div>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            My journey through various roles and companies, showcasing growth and technical expertise.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-pastel-coral/30 md:-translate-x-px"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`relative animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Timeline dot */}
                <div className={`absolute left-4 md:left-1/2 w-4 h-4 bg-pastel-coral rounded-full border-4 border-white shadow-lg md:-translate-x-2 z-10`}></div>

                <div className={`pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-8'}`}>
                  <div className={`bg-soft-gray rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-pastel-coral mb-1">
                          {exp.position}
                        </h3>
                        <h4 className="text-lg font-medium text-charcoal mb-2">
                          {exp.company}
                        </h4>
                      </div>
                      <div className={`text-sm text-charcoal/60 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                        <div>{exp.period}</div>
                        <div>{exp.location}</div>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start text-charcoal/80">
                          <div className={`w-2 h-2 bg-pastel-coral rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                          <span className="text-sm leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-block px-3 py-1 bg-pastel-mint/30 text-charcoal/70 text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
