import React from 'react';
import { Calendar, Trophy, BookOpen, Bell } from 'lucide-react';

const NewsSection = () => {
  const news = [
    {
      icon: Trophy,
      title: 'Outstanding Board Results 2024',
      description: 'Our students achieved 98% pass rate with 15 students scoring above 95%',
      date: 'June 15, 2024',
      type: 'Achievement',
      color: 'text-green-600 bg-green-100'
    },
    {
      icon: Calendar,
      title: 'Annual Sports Day 2024',
      description: 'Join us for our grand sports day celebration on December 20th',
      date: 'December 20, 2024',
      type: 'Event',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      icon: Bell,
      title: 'Winter Break Notice',
      description: 'School will remain closed from Dec 25 to Jan 5 for winter holidays',
      date: 'December 10, 2024',
      type: 'Notice',
      color: 'text-amber-600 bg-amber-100'
    },
    {
      icon: BookOpen,
      title: 'New Science Lab Inaugurated',
      description: 'State-of-the-art physics and chemistry labs now open for students',
      date: 'November 30, 2024',
      type: 'News',
      color: 'text-purple-600 bg-purple-100'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News & Events</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest happenings, achievements, and announcements from our school community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {news.map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-full ${item.color}`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${item.color}`}>
                        {item.type}
                      </span>
                      <span className="text-sm text-gray-500">{item.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200">
            View All News
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;