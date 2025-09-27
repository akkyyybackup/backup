import React from 'react';
import { Monitor, Microscope, BookOpen, Gamepad2, Utensils, Bus } from 'lucide-react';

const Facilities = () => {
  const facilities = [
    {
      icon: Monitor,
      title: 'Smart Classrooms',
      description: 'Interactive whiteboards, projectors, and digital learning tools in every classroom',
      image: 'https://images.pexels.com/photos/8500375/pexels-photo-8500375.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Microscope,
      title: 'Science Laboratories',
      description: 'Well-equipped physics, chemistry, and biology labs with modern equipment',
      image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Monitor,
      title: 'Computer Lab',
      description: 'High-speed internet, latest computers, and software for digital literacy',
      image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: BookOpen,
      title: 'Library',
      description: 'Extensive collection of books, journals, and digital resources',
      image: 'https://images.pexels.com/photos/2908984/pexels-photo-2908984.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Gamepad2,
      title: 'Sports Complex',
      description: 'Indoor and outdoor sports facilities including basketball, cricket, and athletics',
      image: 'https://images.pexels.com/photos/1263348/pexels-photo-1263348.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Bus,
      title: 'Transportation',
      description: 'Safe and reliable school bus service covering major routes',
      image: 'https://images.pexels.com/photos/2209756/pexels-photo-2209756.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    }
  ];

  const additionalFeatures = [
    'Cafeteria with nutritious meals',
    'Medical room with qualified nurse',
    'Wi-Fi enabled campus',
    'CCTV surveillance for safety',
    'Spacious playground',
    'Art and music rooms',
    'Auditorium for events',
    'Parking facilities'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">World-Class Facilities</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Our state-of-the-art infrastructure provides the perfect environment 
            for learning, growth, and development.
          </p>
        </div>
      </section>

      {/* Main Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${facility.image})` }}
                />
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <facility.icon className="h-6 w-6 text-blue-700" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{facility.title}</h3>
                  </div>
                  <p className="text-gray-600">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Additional Amenities</h2>
            <p className="text-xl text-gray-600">
              Everything you need for a complete educational experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Tour CTA */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Experience Our Campus</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            We invite you to visit our campus and see our facilities firsthand. 
            Schedule a tour to experience the Om Sai Vidya Mandir difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200">
              Schedule Campus Tour
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-full font-semibold transition-all duration-200">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;