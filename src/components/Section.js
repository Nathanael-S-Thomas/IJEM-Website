import React, { useEffect, useRef } from 'react';

const Section = ({ 
  children, 
  className = '', 
  bg = 'bg-white',
  padding = 'section-padding',
  animate = true,
  id
}) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!animate) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-animate');
    elements?.forEach((el) => observer.observe(el));

    return () => {
      elements?.forEach((el) => observer.unobserve(el));
    };
  }, [animate]);

  return (
    <section 
      ref={sectionRef}
      id={id}
      className={`${bg} ${padding} ${className}`}
    >
      <div className="container-custom">
        {children}
      </div>
    </section>
  );
};

export const SectionHeader = ({ 
  title, 
  subtitle, 
  centered = true, 
  className = '' 
}) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-ijem-blue mb-4 scroll-animate">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-gray-600 max-w-3xl mx-auto scroll-animate" style={{ animationDelay: '0.2s' }}>
        {subtitle}
      </p>
    )}
  </div>
);

export default Section;
