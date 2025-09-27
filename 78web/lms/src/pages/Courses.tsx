import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Star, Clock, Users, Play } from 'lucide-react';

const Courses: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Web Development', 'Data Science', 'AI/ML', 'Mobile Development', 'Cloud Computing', 'Design', 'Business'];

  const courses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      instructor: 'Sarah Johnson',
      category: 'Web Development',
      rating: 4.9,
      students: 15420,
      duration: '40 hours',
      price: 89,
      originalPrice: 199,
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      description: 'Master HTML, CSS, JavaScript, React, Node.js, and more in this comprehensive bootcamp.',
      level: 'Beginner to Advanced'
    },
    {
      id: 2,
      title: 'Data Science with Python',
      instructor: 'Dr. Michael Chen',
      category: 'Data Science',
      rating: 4.8,
      students: 12340,
      duration: '35 hours',
      price: 99,
      originalPrice: 179,
      image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      description: 'Learn data analysis, visualization, and machine learning with Python and popular libraries.',
      level: 'Intermediate'
    },
    {
      id: 3,
      title: 'AI & Machine Learning Masterclass',
      instructor: 'Prof. Emily Davis',
      category: 'AI/ML',
      rating: 4.9,
      students: 8750,
      duration: '50 hours',
      price: 129,
      originalPrice: 249,
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      description: 'Dive deep into artificial intelligence and machine learning concepts with hands-on projects.',
      level: 'Advanced'
    },
    {
      id: 4,
      title: 'React Native Mobile Development',
      instructor: 'Alex Rodriguez',
      category: 'Mobile Development',
      rating: 4.7,
      students: 9630,
      duration: '30 hours',
      price: 79,
      originalPrice: 149,
      image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      description: 'Build cross-platform mobile apps with React Native and deploy to iOS and Android.',
      level: 'Intermediate'
    },
    {
      id: 5,
      title: 'AWS Cloud Architect Certification',
      instructor: 'David Kim',
      category: 'Cloud Computing',
      rating: 4.8,
      students: 6540,
      duration: '45 hours',
      price: 149,
      originalPrice: 299,
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      description: 'Master AWS services and prepare for the Solutions Architect certification exam.',
      level: 'Advanced'
    },
    {
      id: 6,
      title: 'UI/UX Design Fundamentals',
      instructor: 'Lisa Wang',
      category: 'Design',
      rating: 4.6,
      students: 11200,
      duration: '25 hours',
      price: 69,
      originalPrice: 129,
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      description: 'Learn design principles, user research, wireframing, and prototyping with industry tools.',
      level: 'Beginner'
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Courses
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover world-class courses taught by industry experts. Learn at your own pace and advance your career.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses, instructors, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Course Image */}
              <div className="relative overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {course.level}
                </div>
                <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Play className="h-4 w-4 text-blue-600" />
                </div>
                <div className="absolute bottom-4 right-4">
                  <div className="bg-white px-3 py-1 rounded-full">
                    <span className="text-lg font-bold text-blue-600">${course.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">${course.originalPrice}</span>
                  </div>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <div className="mb-2">
                  <span className="text-sm text-blue-600 font-medium">{course.category}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="font-medium">by {course.instructor}</span>
                </div>

                {/* Course Stats */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-700 ml-1">{course.rating}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600 ml-1">{course.students.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600 ml-1">{course.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Enroll Button */}
                <Link
                  to="/payment"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-center hover:bg-blue-700 transition-colors duration-200 block"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;