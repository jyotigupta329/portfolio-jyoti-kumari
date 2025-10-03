import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4 animate-slide-up">
            About Me
          </h2>
          <div className="w-24 h-1 bg-pastel-coral mx-auto mb-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold text-charcoal mb-6">
              Detail-driven Full-Stack Software Engineer
            </h3>
            <p className="text-lg text-charcoal/80 mb-6 leading-relaxed">
              With 8+ years of experience in software development, I specialize in creating exceptional user experiences through frontend-heavy development. My expertise spans modern frontend technologies like Angular and TypeScript, combined with robust backend development using Java and Spring Boot.
            </p>
            <p className="text-lg text-charcoal/80 mb-6 leading-relaxed">
              I believe in writing clean, maintainable code and creating intuitive user interfaces that solve real-world problems. My approach combines technical excellence with creative problem-solving to deliver high-quality software solutions.
            </p>
            <p className="text-lg text-charcoal/80 mb-8 leading-relaxed">
              I leverage modern AI tools like GitHub Copilot and Cline to streamline development workflows, automate repetitive tasks, and enhance debugging processes. This combination of traditional development skills with AI-assisted techniques results in faster delivery and improved code quality.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-pastel-mint/20 rounded-lg">
                <div className="text-2xl font-bold text-pastel-coral mb-2">8+</div>
                <div className="text-charcoal/70">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-pastel-lavender/20 rounded-lg">
                <div className="text-2xl font-bold text-pastel-coral mb-2">15+</div>
                <div className="text-charcoal/70">Technologies</div>
              </div>
            </div>
          </div>

          <div className="animate-slide-up">
            <div className="bg-gradient-to-br from-pastel-mint to-pastel-lavender p-8 rounded-2xl shadow-lg">
              <h4 className="text-xl font-semibold text-charcoal mb-6 text-center">
                Core Expertise
              </h4>

              <div className="space-y-4">
                <div className="flex items-center p-3 bg-white/50 rounded-lg">
                  <div className="w-3 h-3 bg-pastel-coral rounded-full mr-3"></div>
                  <span className="text-charcoal">Frontend Development (Angular, TypeScript, React)</span>
                </div>
                <div className="flex items-center p-3 bg-white/50 rounded-lg">
                  <div className="w-3 h-3 bg-pastel-turquoise rounded-full mr-3"></div>
                  <span className="text-charcoal">Backend Development (Java, Spring Boot)</span>
                </div>
                <div className="flex items-center p-3 bg-white/50 rounded-lg">
                  <div className="w-3 h-3 bg-pastel-peach rounded-full mr-3"></div>
                  <span className="text-charcoal">UI/UX Design & Accessibility (WCAG)</span>
                </div>
                <div className="flex items-center p-3 bg-white/50 rounded-lg">
                  <div className="w-3 h-3 bg-pastel-sage rounded-full mr-3"></div>
                  <span className="text-charcoal">Performance Optimization & Testing</span>
                </div>
                <div className="flex items-center p-3 bg-white/50 rounded-lg">
                  <div className="w-3 h-3 bg-pastel-coral rounded-full mr-3"></div>
                  <span className="text-charcoal">AI-Assisted Development (Copilot, Cline)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
