import React from 'react';

const Education: React.FC = () => {
  const education = [
    {
      degree: 'MS in Computer Science',
      institution: 'Texas State University San Marcos',
      period: 'May 2016 – Dec 2018',
      details: 'Focused on advanced software engineering concepts, algorithms, and system design.'
    },
    {
      degree: 'B-Tech in Computer Science',
      institution: 'NIST Berhampur',
      period: 'Sep 2008 – Aug 2012',
      details: 'Comprehensive foundation in computer science principles and programming fundamentals.'
    }
  ];

  const certifications = [
    {
      name: 'UX/UI – Full Stack Web Development (MERN)',
      issuer: 'University of Texas, Austin',
      period: 'Jul 2018 – Dec 2018',
      description: 'Comprehensive training in modern web development using MongoDB, Express, React, and Node.js.'
    },
    {
      name: 'Oracle Certified Professional, Java SE 6 Programmer',
      issuer: 'Oracle',
      period: 'Aug 2014',
      description: 'Demonstrated expertise in Java programming fundamentals and best practices.'
    }
  ];

  return (
    <section id="education" className="py-20 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4 animate-slide-up">
            Education & Certifications
          </h2>
          <div className="w-24 h-1 bg-pastel-coral mx-auto mb-6"></div>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            My academic background and professional certifications that have shaped my technical expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Education */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold text-charcoal mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-pastel-coral" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
              </svg>
              Education
            </h3>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={edu.degree}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-lg font-semibold text-pastel-coral mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-charcoal font-medium">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-right text-sm text-charcoal/60">
                      {edu.period}
                    </div>
                  </div>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold text-charcoal mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-pastel-turquoise" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Certifications
            </h3>

            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <div
                  key={cert.name}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-lg font-semibold text-pastel-turquoise mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-charcoal font-medium">
                        {cert.issuer}
                      </p>
                    </div>
                    <div className="text-right text-sm text-charcoal/60">
                      {cert.period}
                    </div>
                  </div>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-pastel-mint to-pastel-lavender rounded-2xl p-8 text-center animate-slide-up">
          <h3 className="text-xl font-semibold text-charcoal mb-4">
            Continuous Learning Philosophy
          </h3>
          <p className="text-charcoal/80 max-w-3xl mx-auto leading-relaxed">
            I believe in continuous learning and staying updated with the latest technologies and industry best practices.
            My experience with modern AI tools like GitHub Copilot and Cline reflects my commitment to leveraging cutting-edge
            technologies to enhance development productivity and code quality.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
