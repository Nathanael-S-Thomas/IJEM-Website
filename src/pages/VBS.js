import React, { useState } from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';

const VBS = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    church: '',
    location: '',
    dates: '',
    childrenCount: '',
    message: ''
  });

  const heroButtons = [
    { to: '#booking-form', text: 'Book VBS Program', primary: true },
    { to: '/donation', text: 'Support VBS', primary: false },
  ];

  const locations = [
    'Uttar Pradesh', 'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu',
    'Andhra Pradesh', 'Telangana', 'Kerala', 'Madhya Pradesh', 'Rajasthan',
    'Gujarat', 'Punjab', 'Haryana', 'West Bengal', 'Bihar', 'Nepal'
  ];

  const activities = [
    {
      title: 'Bible Stories',
      icon: '📖',
      description: 'Engaging storytelling from the Bible with moral lessons and practical applications.',
      ageGroup: '5-15 years',
      duration: '45 minutes per session'
    },
    {
      title: 'Songs & Worship',
      icon: '🎵',
      description: 'Fun, energetic songs and worship sessions that children love and remember.',
      ageGroup: 'All ages',
      duration: '30 minutes per session'
    },
    {
      title: 'Creative Crafts',
      icon: '🎨',
      description: 'Hands-on craft activities that reinforce biblical truths and develop creativity.',
      ageGroup: '5-12 years',
      duration: '60 minutes per session'
    },
    {
      title: 'Youth Counselling',
      icon: '💬',
      description: 'Personal counseling and guidance for youth facing life challenges and decisions.',
      ageGroup: '13-18 years',
      duration: '30 minutes per session'
    },
    {
      title: 'Addiction Awareness',
      icon: '⚠️',
      description: 'Age-appropriate education about the dangers of addiction and making healthy choices.',
      ageGroup: '12-18 years',
      duration: '45 minutes per session'
    },
    {
      title: 'Games & Activities',
      icon: '🎮',
      description: 'Interactive games and team-building activities that teach cooperation and values.',
      ageGroup: 'All ages',
      duration: '45 minutes per session'
    }
  ];

  const programFeatures = [
    {
      title: 'Comprehensive Curriculum',
      description: 'Bible-based, age-appropriate curriculum designed for spiritual growth.',
      icon: '📚'
    },
    {
      title: 'Trained Teachers',
      description: 'Dedicated and trained teachers passionate about children\'s ministry.',
      icon: '👩‍🏫'
    },
    {
      title: 'Safe Environment',
      description: 'Child-safe environment with proper safety measures and protocols.',
      icon: '🛡️'
    },
    {
      title: 'Follow-up Program',
      description: 'Regular follow-up and continued support after the VBS program.',
      icon: '🔄'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      church: '',
      location: '',
      dates: '',
      childrenCount: '',
      message: ''
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="VBS Program 2025"
        subtitle="Vacation Bible School reaching 15 states in India + Nepal"
        buttons={heroButtons}
      />

      {/* Program Overview Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="About VBS Program"
          subtitle="Transforming young lives through the love of Christ"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-ijem-blue mb-4">
              What is VBS?
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Vacation Bible School (VBS) is an exciting program designed to help children 
              learn about God's love through interactive activities, Bible stories, songs, 
              and crafts. Our VBS program reaches thousands of children across multiple states, 
              providing them with a foundation of faith and moral values.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              In 2025, we're expanding our reach to cover 15 states across India plus Nepal, 
              touching the lives of over 10,000 children with the message of hope and love.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-ijem-gold mb-1">15+</div>
                <div className="text-sm text-gray-600">States Covered</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-ijem-gold mb-1">10,000+</div>
                <div className="text-sm text-gray-600">Children Reached</div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-serif font-bold text-ijem-blue mb-4">
              Program Locations
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {locations.map((location, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <span className="text-ijem-gold">✓</span>
                  <span className="text-gray-700">{location}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Activities Section */}
      <Section>
        <SectionHeader
          title="VBS Activities"
          subtitle="Engaging programs designed for spiritual and personal growth"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="text-3xl mb-3 text-center">{activity.icon}</div>
                <h3 className="text-lg font-semibold text-ijem-blue text-center">
                  {activity.title}
                </h3>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 text-sm mb-3">{activity.description}</p>
                <div className="space-y-1 text-xs">
                  <div><span className="font-semibold">Age Group:</span> {activity.ageGroup}</div>
                  <div><span className="font-semibold">Duration:</span> {activity.duration}</div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Program Features Section */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Why Choose Our VBS?"
            subtitle="Features that make our program exceptional"
            className="text-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programFeatures.map((feature, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-ijem-gold">{feature.title}</h3>
                <p className="text-gray-200 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Impact Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="VBS Impact"
          subtitle="Making a difference in young lives"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <Card className="text-center">
            <div className="text-4xl font-bold text-ijem-blue mb-2">50,000+</div>
            <h3 className="text-lg font-semibold text-ijem-blue mb-1">Children Impacted</h3>
            <p className="text-gray-600 text-sm">Since our VBS program began</p>
          </Card>
          
          <Card className="text-center">
            <div className="text-4xl font-bold text-ijem-blue mb-2">500+</div>
            <h3 className="text-lg font-semibold text-ijem-blue mb-1">Volunteers Trained</h3>
            <p className="text-gray-600 text-sm">Dedicated teachers and helpers</p>
          </Card>
          
          <Card className="text-center">
            <div className="text-4xl font-bold text-ijem-blue mb-2">100+</div>
            <h3 className="text-lg font-semibold text-ijem-blue mb-1">Churches Partnered</h3>
            <p className="text-gray-600 text-sm">Working together to reach children</p>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="bg-ijem-blue/5">
            <CardBody className="text-center">
              <p className="text-lg text-gray-700 italic mb-4">
                "VBS was the best week of my life! I learned about Jesus, made new friends, 
                and had so much fun. I can't wait for next year!"
              </p>
              <p className="text-ijem-gold font-semibold">- VBS Participant, Age 10</p>
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* Booking Form Section */}
      <Section id="booking-form">
        <SectionHeader
          title="Book VBS Program"
          subtitle="Bring VBS to your community or church"
        />
        
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <h3 className="text-2xl font-serif font-bold text-ijem-blue text-center">
                VBS Program Registration
              </h3>
              <p className="text-gray-600 text-center">
                Fill out this form to book VBS program for your church or community
              </p>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Church/Organization Name
                    </label>
                    <input
                      type="text"
                      name="church"
                      value={formData.church}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location/Address *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Dates
                    </label>
                    <input
                      type="text"
                      name="dates"
                      value={formData.dates}
                      onChange={handleInputChange}
                      placeholder="e.g., Summer 2025"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expected Number of Children
                  </label>
                  <input
                    type="text"
                    name="childrenCount"
                    value={formData.childrenCount}
                    onChange={handleInputChange}
                    placeholder="e.g., 50-100 children"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                  ></textarea>
                </div>

                <button type="submit" className="w-full btn-primary">
                  Book VBS Program
                </button>
              </form>
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* Support VBS Section */}
      <Section bg="bg-gradient-to-r from-ijem-blue to-ijem-blue/90">
        <div className="text-center text-white py-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Support VBS Ministry
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Your partnership helps us reach more children with the love of Christ. 
            Consider supporting VBS through prayer, volunteering, or financial contributions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/donation" className="btn-primary">
              Donate to VBS
            </a>
            <a href="/contact" className="btn-secondary">
              Volunteer for VBS
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default VBS;
