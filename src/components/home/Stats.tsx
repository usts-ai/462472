import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../../data/products';

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-red-600">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <motion.div 
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2"
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  delay: index * 0.1 + 0.2
                }}
                viewport={{ once: true }}
              >
                {stat.value}
              </motion.div>
              <p className="text-red-100">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
