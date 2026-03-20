import React from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';

const About = () => {
  const heroButtons = [
    { to: '/contact', text: 'Contact Us', primary: true },
    { to: '/donation', text: 'Support Our Vision', primary: false },
  ];

  const coreValues = [
    {
      title: 'Prayer',
      description: 'We believe in the power of prayer to transform lives and communities.',
      icon: '🙏'
    },
    {
      title: 'Discipleship',
      description: 'We are committed to making devoted followers of Jesus Christ.',
      icon: '📖'
    },
    {
      title: 'Leadership',
      description: 'We raise and equip leaders who will impact their generation.',
      icon: '👑'
    },
    {
      title: 'Outreach',
      description: 'We take the gospel to every corner of society.',
      icon: '🌍'
    }
  ];

  const timeline = [
    {
      year: 'Before 2015',
      title: 'The Struggle',
      description: 'A period of personal challenges and spiritual searching, laying the foundation for what was to come.'
    },
    {
      year: '2015',
      title: 'Divine Encounter',
      description: 'A life-changing encounter with God that sparked the vision for ministry and transformed the mission.'
    },
    {
      year: '2015',
      title: 'Ministry Begins',
      description: 'In Jesus Ever Ministries was officially established with a clear vision to raise a fruitful generation.'
    },
    {
      year: '2016-2020',
      title: 'Church Planting in UP',
      description: 'Established multiple churches across Uttar Pradesh, reaching communities with the gospel.'
    },
    {
      year: '2021-Present',
      title: 'National Expansion',
      description: 'Expanded to multiple states with youth camps, VBS programs, and leadership development initiatives.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="About IJEM"
        subtitle="Our vision, mission, and the story behind In Jesus Ever Ministries"
        buttons={heroButtons}
      />

      {/* Vision & Mission Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Our Vision & Mission"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="border-l-4 border-ijem-gold">
            <CardHeader>
              <h3 className="text-2xl font-serif font-bold text-ijem-blue mb-4">Our Vision</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-700 leading-relaxed text-lg italic">
                "To nurture and empower young individuals to grow as devoted disciples and manifest God's kingdom on Earth."
              </p>
              <p className="text-gray-600 mt-4">
                We envision a generation of young people who are deeply rooted in their faith, 
                passionate about God's purposes, and committed to bringing transformation to their communities.
              </p>
            </CardBody>
          </Card>

          <Card className="border-l-4 border-ijem-gold">
            <CardHeader>
              <h3 className="text-2xl font-serif font-bold text-ijem-blue mb-4">Our Mission</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-700 leading-relaxed text-lg italic">
                "To bring billions of souls into God's kingdom through prayer, leadership, youth movements, children's ministries, churches, and global outreach."
              </p>
              <p className="text-gray-600 mt-4">
                We are committed to holistic ministry that addresses spiritual, educational, and social needs, 
                creating lasting impact in the lives of individuals and communities.
              </p>
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* Core Values Section */}
      <Section>
        <SectionHeader
          title="Our Core Values"
          subtitle="The foundational principles that guide everything we do."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreValues.map((value, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-ijem-blue">{value.title}</h3>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600">{value.description}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Founder Section */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Our Founder"
            subtitle="The man behind the vision"
            className="text-white"
          />
          
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="w-32 h-32 bg-ijem-gold rounded-full mx-auto flex items-center justify-center">
                <span className="text-4xl text-ijem-blue font-bold">BKR</span>
              </div>
            </div>
            
            <h2 className="text-3xl font-serif font-bold mb-4 text-ijem-gold">
              Ps. Blesson K Rajan
            </h2>
            
            <p className="text-xl mb-8 text-gray-300">
              Founder & President, In Jesus Ever Ministries
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 text-left">
              <h3 className="text-2xl font-semibold mb-4 text-ijem-gold">The Journey</h3>
              <p className="text-gray-200 leading-relaxed mb-6">
                From a place of personal struggle and searching, Ps. Blesson K Rajan experienced a 
                life-changing divine encounter that transformed his life and gave birth to a powerful vision. 
                In 2015, this encounter led to the establishment of In Jesus Ever Ministries with a clear 
                and compelling mission to raise a fruitful generation for God's kingdom.
              </p>
              <p className="text-gray-200 leading-relaxed">
                Under his leadership, the ministry has grown from a small fellowship to a movement 
                spanning multiple states, touching thousands of lives through churches, youth camps, 
                VBS programs, and leadership development initiatives. His passion for prayer, 
                discipleship, and outreach continues to inspire and equip countless individuals 
                to fulfill their God-given purpose.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Timeline Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Our Journey"
          subtitle="Key milestones in the history of IJEM"
        />
        
        <div className="max-w-4xl mx-auto">
          {timeline.map((event, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-8 mb-12 scroll-animate">
              <div className="md:w-1/4">
                <div className="text-2xl font-bold text-ijem-gold">{event.year}</div>
              </div>
              <div className="md:w-3/4">
                <Card>
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-ijem-blue">{event.title}</h3>
                  </CardHeader>
                  <CardBody>
                    <p className="text-gray-600">{event.description}</p>
                  </CardBody>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Call to Action */}
      <Section bg="bg-gradient-to-r from-ijem-blue to-ijem-blue/90">
        <div className="text-center text-white py-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Join Our Story
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Be part of what God is doing through In Jesus Ever Ministries. 
            Together, we can make a difference that lasts for eternity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary">
              Get Involved
            </a>
            <a href="/donation" className="btn-secondary">
              Partner With Us
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default About;
