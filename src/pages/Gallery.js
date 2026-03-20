import React, { useState } from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const heroButtons = [
    { to: '/contact', text: 'Share Your Photos', primary: true },
    { to: '/events', text: 'Upcoming Events', primary: false },
  ];

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'camps', name: 'Youth Camps' },
    { id: 'vbs', name: 'VBS Programs' },
    { id: 'ministry', name: 'Ministry Events' },
    { id: 'outreach', name: 'Outreach Programs' },
    { id: 'leadership', name: 'Leadership Training' }
  ];

  // Placeholder gallery data - in a real app, these would be actual image URLs
  const galleryImages = [
    // Youth Camps
    { id: 1, category: 'camps', title: 'Koinonia Camp 2022', location: 'Lucknow' },
    { id: 2, category: 'camps', title: 'Leaders Meet 2023', location: 'Jammu' },
    { id: 3, category: 'camps', title: 'Shekinah Gathering', location: 'Noida 2023' },
    { id: 4, category: 'camps', title: 'Final Exodus 2024', location: 'Noida' },
    { id: 5, category: 'camps', title: 'Watchtower Gathering', location: 'Gujarat' },
    { id: 6, category: 'camps', title: 'Worship Session', location: 'Delhi Camp' },
    
    // VBS Programs
    { id: 7, category: 'vbs', title: 'VBS 2023 - Uttar Pradesh', location: 'Multiple Locations' },
    { id: 8, category: 'vbs', title: 'Children Learning', location: 'Maharashtra' },
    { id: 9, category: 'vbs', title: 'VBS Craft Time', location: 'Karnataka' },
    { id: 10, category: 'vbs', title: 'Bible Story Session', location: 'Tamil Nadu' },
    { id: 11, category: 'vbs', title: 'VBS Games', location: 'Andhra Pradesh' },
    { id: 12, category: 'vbs', title: 'VBS Graduation', location: 'Kerala' },
    
    // Ministry Events
    { id: 13, category: 'ministry', title: 'Sunday Service', location: 'Main Church' },
    { id: 14, category: 'ministry', title: 'Prayer Meeting', location: 'Church Hall' },
    { id: 15, category: 'ministry', title: 'Baptism Service', location: 'River Bank' },
    { id: 16, category: 'ministry', title: 'Christmas Celebration', location: 'Church Campus' },
    { id: 17, category: 'ministry', title: 'Easter Service', location: 'Main Church' },
    { id: 18, category: 'ministry', title: 'Thanksgiving Service', location: 'Church Hall' },
    
    // Outreach Programs
    { id: 19, category: 'outreach', title: 'Village Outreach', location: 'Rural UP' },
    { id: 20, category: 'outreach', title: 'Medical Camp', location: 'Slum Area' },
    { id: 21, category: 'outreach', title: 'Food Distribution', location: 'Tribal Area' },
    { id: 22, category: 'outreach', title: 'Community Service', location: 'Local Village' },
    { id: 23, category: 'outreach', title: 'Street Ministry', location: 'City Center' },
    { id: 24, category: 'outreach', title: 'Educational Support', location: 'Poor Community' },
    
    // Leadership Training
    { id: 25, category: 'leadership', title: 'Leadership Workshop', location: 'Training Center' },
    { id: 26, category: 'leadership', title: 'Discipleship Training', location: 'Church Campus' },
    { id: 27, category: 'leadership', title: 'Ministry Training', location: 'Conference Hall' },
    { id: 28, category: 'leadership', title: 'Team Building', location: 'Retreat Center' },
    { id: 29, category: 'leadership', title: 'Leadership Summit', location: 'Convention Center' },
    { id: 30, category: 'leadership', title: 'Mentorship Program', location: 'Local Church' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openImageModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  // Placeholder image component - in a real app, this would display actual images
  const PlaceholderImage = ({ image, size = 'medium' }) => {
    const sizeClasses = {
      small: 'h-32',
      medium: 'h-48',
      large: 'h-64'
    };

    return (
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-ijem-blue to-ijem-gold rounded-lg flex items-center justify-center text-white relative overflow-hidden group cursor-pointer`}
           onClick={() => openImageModal(image)}>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
        <div className="relative z-10 text-center p-4">
          <div className="text-3xl mb-2">📷</div>
          <div className="text-sm font-semibold">{image.title}</div>
          <div className="text-xs opacity-80">{image.location}</div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Gallery"
        subtitle="Capturing moments of God's faithfulness and ministry impact"
        buttons={heroButtons}
      />

      {/* Filter Section */}
      <Section bg="bg-ijem-light">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-serif font-bold text-ijem-blue mb-4">
            Ministry Moments
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our collection of photos from various events, camps, and ministry activities. 
            Each image tells a story of God's work and lives being transformed.
          </p>
        </div>
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full transition-colors duration-300 ${
                selectedCategory === category.id
                  ? 'bg-ijem-gold text-ijem-blue font-semibold'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="text-center text-sm text-gray-600">
          Showing {filteredImages.length} photos
          {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
        </div>
      </Section>

      {/* Gallery Grid */}
      <Section>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredImages.map((image) => (
            <div key={image.id} className="scroll-animate">
              <PlaceholderImage image={image} size="medium" />
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📷</div>
            <p className="text-gray-500 text-lg">No photos found in this category.</p>
          </div>
        )}
      </Section>

      {/* Featured Collections */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Featured Collections"
          subtitle="Highlighting our most memorable moments"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-gradient-to-br from-ijem-blue to-ijem-gold rounded-lg p-8 mb-4">
              <div className="text-5xl mb-3">🏕️</div>
              <h3 className="text-xl font-semibold text-white mb-2">Youth Camps</h3>
              <p className="text-white/80 text-sm">Powerful encounters and life-changing moments</p>
            </div>
            <button 
              onClick={() => setSelectedCategory('camps')}
              className="btn-secondary text-sm"
            >
              View Camp Photos
            </button>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-br from-ijem-blue to-ijem-gold rounded-lg p-8 mb-4">
              <div className="text-5xl mb-3">🧒</div>
              <h3 className="text-xl font-semibold text-white mb-2">VBS Programs</h3>
              <p className="text-white/80 text-sm">Children learning and growing in faith</p>
            </div>
            <button 
              onClick={() => setSelectedCategory('vbs')}
              className="btn-secondary text-sm"
            >
              View VBS Photos
            </button>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-br from-ijem-blue to-ijem-gold rounded-lg p-8 mb-4">
              <div className="text-5xl mb-3">🤝</div>
              <h3 className="text-xl font-semibold text-white mb-2">Outreach</h3>
              <p className="text-white/80 text-sm">Serving communities and sharing love</p>
            </div>
            <button 
              onClick={() => setSelectedCategory('outreach')}
              className="btn-secondary text-sm"
            >
              View Outreach Photos
            </button>
          </div>
        </div>
      </Section>

      {/* Statistics */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Gallery by the Numbers"
            subtitle="Our visual ministry impact"
            className="text-white"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-ijem-gold mb-2">500+</div>
              <div className="text-gray-300">Photos Captured</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-ijem-gold mb-2">50+</div>
              <div className="text-gray-300">Events Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-ijem-gold mb-2">15+</div>
              <div className="text-gray-300">Locations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-ijem-gold mb-2">1000+</div>
              <div className="text-gray-300">Lives Shown</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contribute Section */}
      <Section>
        <div className="text-center">
          <SectionHeader
            title="Share Your Moments"
            subtitle="Be part of our visual story"
          />
          
          <div className="max-w-2xl mx-auto">
            <p className="text-gray-600 mb-8">
              Have photos from our events? We'd love to see them! Share your moments and help us 
              document the amazing work God is doing through IJEM ministries.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl mb-2">📤</div>
                <h3 className="font-semibold text-ijem-blue mb-1">Upload Photos</h3>
                <p className="text-sm text-gray-600">Share your event photos</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🏷️</div>
                <h3 className="font-semibold text-ijem-blue mb-1">Tag & Describe</h3>
                <p className="text-sm text-gray-600">Add details and context</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🌟</div>
                <h3 className="font-semibold text-ijem-blue mb-1">Get Featured</h3>
                <p className="text-sm text-gray-600">See your photos in our gallery</p>
              </div>
            </div>
            
            <a href="/contact" className="btn-primary">
              Submit Your Photos
            </a>
          </div>
        </div>
      </Section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-serif font-bold text-ijem-blue">{selectedImage.title}</h3>
                <button 
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                >
                  ×
                </button>
              </div>
              
              <div className="bg-gradient-to-br from-ijem-blue to-ijem-gold rounded-lg h-96 flex items-center justify-center text-white mb-4">
                <div className="text-center">
                  <div className="text-6xl mb-4">📷</div>
                  <div className="text-xl font-semibold">{selectedImage.title}</div>
                  <div className="text-lg opacity-80">{selectedImage.location}</div>
                </div>
              </div>
              
              <div className="text-center text-gray-600">
                <p>This would display the full-size image in a real implementation.</p>
                <p className="text-sm mt-2">Category: {categories.find(c => c.id === selectedImage.category)?.name}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
