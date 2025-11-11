import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const galleryItems = [
  { type: 'image', src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2070&auto=format&fit=crop', alt: 'Wedding decoration' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1525258946800-98cfd6ac79ec?q=80&w=2070&auto=format&fit=crop', alt: 'Birthday party' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1607289528223-c2156a903b4b?q=80&w=2070&auto=format&fit=crop', alt: 'Baby shower' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1542639235-903634565a3d?q=80&w=2070&auto=format&fit=crop', alt: 'Corporate event' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1593103244953-624c1437731f?q=80&w=1939&auto=format&fit=crop', alt: 'Car decoration' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=2070&auto=format&fit=crop', alt: 'Stage setup' },
];

const Gallery: React.FC = () => {
  const [lightboxItem, setLightboxItem] = useState<{src: string; alt: string} | null>(null);

  const openLightbox = (item: {src: string; alt: string}) => {
    setLightboxItem(item);
  };

  const closeLightbox = () => {
    setLightboxItem(null);
  };

  return (
    <section id="gallery" className="section bg-pastel-pink/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center mb-12 text-soft-black"
        >
          Our Gallery
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
              onClick={() => openLightbox(item)}
            >
              <img src={item.src} alt={item.alt} className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-center justify-center">
                <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500">{item.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4" onClick={closeLightbox}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative max-w-4xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={lightboxItem.src} alt={lightboxItem.alt} className="max-w-full max-h-[90vh] rounded-lg" />
            <button onClick={closeLightbox} className="absolute -top-4 -right-4 bg-white text-soft-black rounded-full p-2 hover:bg-gray-200 transition">
              <X size={24} />
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
