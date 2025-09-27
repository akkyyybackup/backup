import React, { useState } from 'react';
import { Search, BookOpen, Video, FileText, Headphones, Download, ExternalLink } from 'lucide-react';

const LearningResources: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const resourceTypes = ['All', 'Articles', 'Videos', 'eBooks', 'Podcasts', 'Templates', 'Tools'];

  const resources = [
    {
      id: 1,
      title: 'The Complete Guide to Modern Web Development',
      type: 'eBooks',
      category: 'Web Development',
      description: 'A comprehensive guide covering the latest web technologies, best practices, and industry trends.',
      icon: BookOpen,
      downloadable: true,
      url: '#',
      author: 'Sarah Johnson',
      readTime: '45 min read',
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    },
    {
      id: 2,
      title: 'JavaScript ES6+ Features Explained',
      type: 'Videos',
      category: 'Programming',
      description: 'Master the latest JavaScript features with practical examples and use cases.',
      icon: Video,
      downloadable: false,
      url: '#',
      author: 'Michael Chen',
      readTime: '32 min watch',
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    },
    {
      id: 3,
      title: 'Data Science Career Roadmap 2025',
      type: 'Articles',
      category: 'Data Science',
      description: 'Your complete guide to breaking into data science, including skills, tools, and career paths.',
      icon: FileText,
      downloadable: false,
      url: '#',
      author: 'Dr. Emily Davis',
      readTime: '12 min read',
      image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    },
    {
      id: 4,
      title: 'Tech Talks: Future of AI Podcast',
      type: 'Podcasts',
      category: 'AI/ML',
      description: 'Weekly discussions on artificial intelligence trends, breakthroughs, and industry insights.',
      icon: Headphones,
      downloadable: true,
      url: '#',
      author: 'AI Research Team',
      readTime: '45 min listen',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    },
    {
      id: 5,
      title: 'React Component Library Template',
      type: 'Templates',
      category: 'Web Development',
      description: 'A complete template for building and documenting your own React component library.',
      icon: FileText,
      downloadable: true,
      url: '#',
      author: 'Development Team',
      readTime: 'Template',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    },
    {
      id: 6,
      title: 'Mobile App Design Best Practices',
      type: 'Articles',
      category: 'Design',
      description: 'Essential design principles for creating intuitive and engaging mobile applications.',
      icon: FileText,
      downloadable: false,
      url: '#',
      author: 'Lisa Wang',
      readTime: '18 min read',
      image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    },
    {
      id: 7,
      title: 'Python for Data Analysis Toolkit',
      type: 'Tools',
      category: 'Data Science',
      description: 'A collection of Python scripts and tools for common data analysis tasks.',
      icon: Download,
      downloadable: true,
      url: '#',
      author: 'Data Science Team',
      readTime: 'Toolkit',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    },
    {
      id: 8,
      title: 'Cloud Architecture Patterns Video Series',
      type: 'Videos',
      category: 'Cloud Computing',
      description: 'Learn cloud architecture patterns through real-world examples and case studies.',
      icon: Video,
      downloadable: false,
      url: '#',
      author: 'David Kim',
      readTime: '2 hours watch',
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || resource.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Learning Resources
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expand your knowledge with our curated collection of articles, videos, eBooks, and tools.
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
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            
            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {resourceTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Resource Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          {resourceTypes.slice(1).map((type) => {
            const icons = {
              Articles: FileText,
              Videos: Video,
              eBooks: BookOpen,
              Podcasts: Headphones,
              Templates: FileText,
              Tools: Download
            };
            const Icon = icons[type as keyof typeof icons];
            
            return (
              <div
                key={type}
                onClick={() => setSelectedType(type)}
                className={`p-4 rounded-xl text-center cursor-pointer transition-all duration-200 ${
                  selectedType === type
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <Icon className="h-6 w-6 mx-auto mb-2" />
                <div className="text-sm font-medium">{type}</div>
              </div>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            Showing {filteredResources.length} resource{filteredResources.length !== 1 ? 's' : ''}
            {selectedType !== 'All' && ` in ${selectedType}`}
          </p>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => {
            const Icon = resource.icon;
            return (
              <div
                key={resource.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
              >
                {/* Resource Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <Icon className="h-4 w-4 mr-1" />
                    {resource.type}
                  </div>
                  {resource.downloadable && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full">
                      <Download className="h-4 w-4" />
                    </div>
                  )}
                </div>

                {/* Resource Content */}
                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm text-blue-600 font-medium">{resource.category}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    {resource.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4">
                    {resource.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>by {resource.author}</span>
                    <span>{resource.readTime}</span>
                  </div>

                  {/* Action Button */}
                  <a
                    href={resource.url}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-center hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center group"
                  >
                    {resource.downloadable ? (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </>
                    ) : (
                      <>
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Resource
                      </>
                    )}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredResources.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No resources found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningResources;