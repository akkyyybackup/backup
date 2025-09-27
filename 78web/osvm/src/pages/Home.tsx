import React from 'react';
import Hero from '../components/Hero';
import NewsSection from '../components/NewsSection';
import PrincipalMessage from '../components/PrincipalMessage';
import { BookOpen, Users, Award, Building } from 'lucide-react';

const Home = () => {
  const highlights = [
    {
      icon: BookOpen,
      title: 'Comprehensive Curriculum',
      description: 'CBSE affiliated 10+2 education with Science, Commerce, and Arts streams'
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Experienced and dedicated teachers committed to student success'
    },
    {
      icon: Award,
      title: 'Excellence Record',
      description: 'Consistent high performance in board examinations and competitive exams'
    },
    {
      icon: Building,
      title: 'Modern Infrastructure',
      description: 'State-of-the-art facilities including smart classrooms and labs'
    }
  ];

  return (
    <div>
      <Hero />
      
      {/* Highlights Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Om Sai Vidya Mandir?</h2>
            <p className="text-xl text-gray-600">
              Discover what makes us the preferred choice for quality education
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, index) => (
              <div key={index} className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="bg-blue-100 group-hover:bg-blue-200 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 transition-colors">
                  <item.icon className="h-10 w-10 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PrincipalMessage />
      <NewsSection />
    </div>
  );
};

export default Home;