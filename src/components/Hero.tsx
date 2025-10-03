import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pastel-mint via-soft-gray to-pastel-lavender pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal mb-6">
            Jyoti Kumari
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-charcoal/80 mb-8 max-w-3xl mx-auto">
            Full-Stack Software Engineer
          </p>
          <p className="text-lg sm:text-xl text-charcoal/70 mb-12 max-w-2xl mx-auto">
            Detail-driven and creative professional with 8+ years of experience specializing in frontend-heavy development using Angular, TypeScript, and Java.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="mailto:jyoti.gupta329@gmail.com"
              className="inline-flex items-center px-6 py-3 bg-pastel-coral text-white font-medium rounded-lg hover:bg-pastel-coral/90 transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              Get In Touch
            </a>
            <a
              href="https://linkedin.com/in/jyotigupta329"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-white text-charcoal font-medium rounded-lg hover:bg-soft-gray transition-colors duration-300 shadow-lg hover:shadow-xl border border-pastel-coral/20"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"/>
              </svg>
              LinkedIn
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-charcoal/60">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-pastel-coral" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Austin, TX
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-pastel-coral" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              jyoti.gupta329@gmail.com
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
