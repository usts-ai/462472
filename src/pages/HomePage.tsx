import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Categories from '../components/home/Categories';
import Stats from '../components/home/Stats';
import Testimonials from '../components/home/Testimonials';
import Blog from '../components/home/Blog';
import NewsletterSubscribe from '../components/home/NewsletterSubscribe';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <FeaturedProducts />
        <Categories />
        <Stats />
        <Testimonials />
        <Blog />
        <NewsletterSubscribe />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
