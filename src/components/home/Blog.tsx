import React from 'react';
import { motion } from 'framer-motion';
import { blogPosts } from '../../data/products';

const Blog: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos articles récents</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez nos conseils mode, guides d'achat et actualités pour rester à la pointe des tendances.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-0 left-0 bg-red-600 text-white py-1 px-3 m-4 rounded-md text-sm">
                  {post.date}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 hover:text-red-600 transition-colors">
                  <a href="#">{post.title}</a>
                </h3>
                
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                
                <motion.a
                  href="#"
                  className="inline-flex items-center text-red-600 font-medium hover:text-red-800 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <span>Lire l'article</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
