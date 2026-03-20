import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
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
      title: 'VBS Program 2025',
      date: 'Summer 2025',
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
      {/* Hero Section */}
      <Hero
        title="In Jesus Ever Ministries"
        subtitle="Raising a fruitful generation"
        buttons={heroButtons}
      />

      {/* Ministry Highlights Slideshow */}
      <Section>
        <SectionHeader
          title="Ministry Highlights"
          subtitle="Glimpses of God's work through In Jesus Ever Ministries"
        />
        
        <Slideshow 
          images={slideshowImages}
          interval={5000}
          showControls={true}
          showIndicators={true}
          autoPlay={true}
          className="max-w-4xl mx-auto"
        />
        
        <div className="text-center mt-8">
          <Link to="/gallery" className="btn-secondary">
            View Full Gallery
          </Link>
        </div>
      </Section>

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
