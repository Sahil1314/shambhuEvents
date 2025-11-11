import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Instagram } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section bg-soft-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center mb-12"
        >
          Book Your Event
        </motion.h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold mb-4">Get in Touch</h3>
            <p className="text-gray-300 mb-8">
              Ready to plan your perfect event? Fill out the form or use the contact buttons below. We can't wait to hear from you!
            </p>
            <div className="space-y-4">
              <a href="tel:+911234567890" className="flex items-center space-x-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors">
                <Phone className="text-royal-gold" />
                <span>Call Now</span>
              </a>
              <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors">
                <MessageCircle className="text-royal-gold" />
                <span>WhatsApp</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors">
                <Instagram className="text-royal-gold" />
                <span>Instagram</span>
              </a>
            </div>
          </motion.div>
          <motion.form 
            onSubmit={(e) => e.preventDefault()}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <input type="text" placeholder="Your Name" className="w-full p-3 bg-white/10 rounded-md border border-transparent focus:border-royal-gold focus:ring-royal-gold focus:outline-none" />
            <input type="tel" placeholder="Contact Number" className="w-full p-3 bg-white/10 rounded-md border border-transparent focus:border-royal-gold focus:ring-royal-gold focus:outline-none" />
            <select className="w-full p-3 bg-white/10 rounded-md border border-transparent focus:border-royal-gold focus:ring-royal-gold focus:outline-none">
              <option>Select Event Type</option>
              <option>Wedding</option>
              <option>Birthday</option>
              <option>Baby Shower</option>
              <option>Corporate Party</option>
              <option>Other</option>
            </select>
            <input type="date" className="w-full p-3 bg-white/10 rounded-md border border-transparent focus:border-royal-gold focus:ring-royal-gold focus:outline-none" />
            <input type="text" placeholder="Location" className="w-full p-3 bg-white/10 rounded-md border border-transparent focus:border-royal-gold focus:ring-royal-gold focus:outline-none" />
            <textarea placeholder="Your Message" rows={4} className="w-full p-3 bg-white/10 rounded-md border border-transparent focus:border-royal-gold focus:ring-royal-gold focus:outline-none"></textarea>
            <button type="submit" className="w-full bg-royal-gold text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-80 transition-all duration-300">
              Send Request
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
