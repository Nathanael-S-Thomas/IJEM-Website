import React from 'react';
import { Link } from 'react-router-dom';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';
import Slideshow from '../components/Slideshow';
import { slideshowImages } from '../data/slideshow-images';

const Home = () => {
  const heroButtons = [
    { to: '/vbs', text: 'Book VBS', primary: true },
    { to: '/contact', text: 'Join Us', primary: false },
    { to: '/donation', text: 'Donate', primary: false },
  ];

  const aboutFeatures = [
    {
      icon: '🙏',
      title: 'Prayer Ministry',
      description: 'Intercessory prayer teams lifting up nations and communities before God.'
    },
    {
      icon: '👥',
      title: 'Leadership Development',
      description: 'Training and equipping the next generation of spiritual leaders.'
    },
    {
      icon: '🎯',
      title: 'Youth Movements',
      description: 'Dynamic youth programs empowering young people for Christ.'
    },
    {
      icon: '🏫',
      title: 'Children Ministry',
      description: 'Nurturing children in faith through engaging programs and education.'
    },
    {
      icon: '🌍',
      title: 'Global Outreach',
      description: 'Taking the gospel to unreached communities around the world.'
    },
    {
      icon: '⛪',
      title: 'Church Planting',
      description: 'Establishing vibrant communities of faith across India.'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Delhi Youth Camp',
      date: 'Coming Soon',
      location: 'Delhi',
      description: 'Powerful youth gathering with worship, teaching, and ministry.',
      cost: '₹6 Lakhs'
    },
    {
      title: 'Bangalore Leadership Summit',
      date: 'Coming Soon',
      location: 'Bangalore',
      description: 'Leadership training and equipping for ministry leaders.',
      cost: '₹3 Lakhs'
    },
    {
      title: 'VBS Program 2026',
      date: 'Summer 2026',
      location: '15 States + Nepal',
      description: 'Vacation Bible School reaching thousands of children.',
      cost: 'Support Needed'
    }
  ];

  const ministryHighlights = [
    {
      title: 'Souls Reached',
      number: '1000+',
      description: 'Lives transformed through our ministries'
    },
    {
      title: 'Leaders Trained',
      number: '500+',
      description: 'Equipped for ministry and leadership'
    },
    {
      title: 'States Covered',
      number: '15+',
      description: 'Ministry presence across India'
    },
    {
      title: 'Churches Planted',
      number: '25+',
      description: 'New communities of faith established'
    }
  ];

  return (
    <div>
      {/* Hero Section with Slideshow Background */}
      <div className="relative min-h-screen flex items-center justify-center text-white">
        {/* Slideshow as Background */}
        <div className="absolute inset-0 z-0">
          <Slideshow 
            images={slideshowImages}
            interval={5000}
            showControls={false}
            showIndicators={false}
            autoPlay={true}
            fullScreen={true}
            className="w-full h-full"
          />
        </div>
        
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        
        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 fade-in text-shadow">
            In Jesus Ever Ministries
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 text-ijem-gold font-semibold fade-in" style={{ animationDelay: '0.3s' }}>
            Raising a fruitful generation
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in" style={{ animationDelay: '0.6s' }}>
            {heroButtons.map((button, index) => (
              <Link
                key={index}
                to={button.to}
                className={`
                  ${button.primary ? 'btn-primary' : 'btn-secondary'}
                  ${button.className || ''}
                `}
              >
                {button.text}
              </Link>
            ))}
            <Link to="/gallery" className="btn-secondary">
              View Gallery
            </Link>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow z-20">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {/* About Preview Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Who We Are"
          subtitle="In Jesus Ever Ministries (IJEM) is dedicated to nurturing and empowering young individuals to grow as devoted disciples and manifest God's kingdom on Earth."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aboutFeatures.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-ijem-blue">{feature.title}</h3>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600">{feature.description}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/about" className="btn-primary">
            Learn More About Us
          </Link>
        </div>
      </Section>

      {/* Upcoming Events Section */}
      <Section>
        <SectionHeader
          title="Upcoming Events"
          subtitle="Join us for powerful encounters with God through our upcoming camps and programs."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <h3 className="text-xl font-semibold text-ijem-blue mb-2">{event.title}</h3>
                <div className="text-ijem-gold font-semibold mb-1">{event.date}</div>
                <div className="text-sm text-gray-500 mb-2">{event.location}</div>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 mb-4">{event.description}</p>
                {event.cost && (
                  <div className="text-sm text-ijem-blue font-semibold">Cost: {event.cost}</div>
                )}
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/events" className="btn-secondary">
            View All Events
          </Link>
        </div>
      </Section>

      {/* Ministry Highlights Section */}
      <Section bg="bg-ijem-blue">
        <SectionHeader
          title="Ministry Impact"
          subtitle="God's faithfulness demonstrated through transformed lives and communities."
          className="text-white"
        />
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {ministryHighlights.map((highlight, index) => (
            <div key={index} className="text-center text-white">
              <div className="text-4xl md:text-5xl font-bold text-ijem-gold mb-2">
                {highlight.number}
              </div>
              <h3 className="text-lg font-semibold mb-1">{highlight.title}</h3>
              <p className="text-gray-300 text-sm">{highlight.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Call to Action Section */}
      <Section bg="bg-gradient-to-r from-ijem-blue to-ijem-blue/90">
        <div className="text-center text-white py-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Join Us in This Mission
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Together, we can bring billions of souls into God's kingdom through prayer, 
            leadership, youth movements, and global outreach.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Get Involved
            </Link>
            <Link to="/donation" className="btn-secondary">
              Support Our Work
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;
