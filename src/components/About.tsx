import React from 'react';
import { motion } from 'framer-motion';

const services = [
  "Wedding Decor",
  "Stage Setup",
  "Catering Coordination",
  "Birthday Parties",
  "Baby Showers",
  "Corporate Events"
];

const About: React.FC = () => {
  return (
    <section id="about" className="section bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <img src="https://images.unsplash.com/photo-1542992043-c365737c02e8?q=80&w=1968&auto=format&fit=crop" alt="Event planning" className="rounded-lg shadow-2xl w-full" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-soft-black">About Shambhu Events</h2>
            <p className="text-lg text-gray-600 mb-6">
              With over a decade of experience, Shambhu Events has been the creative force behind some of the most memorable celebrations. We are passionate about crafting unique and personalized events that reflect your style and vision. From intimate gatherings to grand galas, our dedicated team ensures every detail is flawlessly executed.
            </p>
            <div className="grid grid-cols-2 gap-4 text-gray-700">
              {services.map((service, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <svg className="w-5 h-5 mr-2 text-royal-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  {service}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
