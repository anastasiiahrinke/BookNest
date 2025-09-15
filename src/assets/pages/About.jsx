// src/pages/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-darkBg text-darkText flex flex-col items-center justify-center p-8">
      <h1 className="font-secondary text-4xl mb-4">About BookNest</h1>
      <p className="font-primary text-lg text-center max-w-xl">
        BookNest is your personal library companion. Add books, explore your collection, and keep track of your reading journey.
      </p>
    </div>
  );
};

export default About;
