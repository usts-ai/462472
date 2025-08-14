import React from 'react';
import { motion } from 'framer-motion';

const NewsletterSubscribe: React.FC = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="relative rounded-2xl overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: 'url(https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/90 to-red-900/90" />
          </div>
          
          <div className="relative z-10 py-16 px-8 sm:px-16 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Rejoignez notre newsletter</h2>
                <p className="text-lg text-red-100 mb-6">
                  Inscrivez-vous pour recevoir en exclusivité nos dernières nouveautés, promotions et conseils personnalisés directement dans votre boîte mail.
                </p>
                
                <ul className="space-y-3 mb-6">
                  {[
                    "Offres exclusives réservées aux abonnés",
                    "Nouveautés en avant-première",
                    "Guides d'achat et conseils personnalisés",
                    "Désinscription facile à tout moment"
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index + 0.3 }}
                      viewport={{ once: true }}
                      className="flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <h3 className="text-xl font-bold mb-6 text-gray-800">S'inscrire gratuitement</h3>
                <form>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Votre nom</label>
                      <input
                        type="text"
                        id="fullName"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-800"
                        placeholder="Jean Dupont"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-800"
                        placeholder="votre@email.com"
                      />
                    </div>
                    
                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="consent"
                        className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                      />
                      <label htmlFor="consent" className="ml-2 block text-sm text-gray-700">
                        J'accepte de recevoir des communications marketing de StyleShop. Je comprends que je peux me désinscrire à tout moment.
                      </label>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors mt-2"
                      type="submit"
                    >
                      S'inscrire à la newsletter
                    </motion.button>
                  </div>
                </form>
                <p className="mt-4 text-xs text-gray-500 text-center">
                  En vous inscrivant, vous acceptez notre politique de confidentialité et nos conditions d'utilisation.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSubscribe;
