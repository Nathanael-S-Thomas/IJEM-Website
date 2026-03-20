import React from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';

const Events = () => {
  const heroButtons = [
    { to: '/contact', text: 'Register for Events', primary: true },
    { to: '/donation', text: 'Sponsor an Event', primary: false },
  ];

  const pastCamps = [
    {
      name: 'Koinonia',
      location: 'Lucknow',
      year: '2022',
      description: 'A powerful youth fellowship camp focused on building community and spiritual growth.',
      attendees: '150+',
      highlights: ['Worship sessions', 'Bible teaching', 'Group activities', 'Personal ministry']
    },
    {
      name: 'Leaders Meet',
      location: 'Jammu',
      year: '2023',
      description: 'Leadership training and equipping conference for ministry leaders and potential leaders.',
      attendees: '80+',
      highlights: ['Leadership workshops', 'Strategic planning', 'Team building', 'Vision casting']
    },
    {
      name: 'Shekinah',
      location: 'Noida',
      year: '2023',
      description: 'An encounter with God\'s presence through worship, prayer, and intensive ministry.',
      attendees: '200+',
      highlights: ['Glory worship', 'Prayer summit', 'Prophetic ministry', 'Healing services']
    },
    {
      name: 'Final Exodus',
      location: 'Noida',
      year: '2024',
      description: 'A breakthrough camp focusing on deliverance, freedom, and stepping into destiny.',
      attendees: '250+',
      highlights: ['Deliverance ministry', 'Freedom teaching', 'Destiny workshops', 'Commissioning service']
    },
    {
      name: 'Watchtower Gathering',
      location: 'Gujarat',
      year: '2024',
      description: 'A watchmen gathering focused on prayer, intercession, and spiritual warfare.',
      attendees: '120+',
      highlights: ['Prayer watches', 'Intercession training', 'Spiritual warfare', 'Nation building']
    }
  ];

  const upcomingCamps = [
    {
      name: 'Delhi Camp',
      location: 'Delhi NCR',
      date: 'Coming Soon',
      estimatedCost: '₹6 Lakhs',
      description: 'A major youth camp targeting the Delhi region with expected attendance of 300+ youth.',
      focus: 'Youth empowerment and leadership development',
      needs: ['Venue booking', 'Food and accommodation', 'Transportation', 'Materials'],
      status: 'Fundraising'
    },
    {
      name: 'Bangalore Camp',
      location: 'Bangalore',
      date: 'Coming Soon',
      estimatedCost: '₹3 Lakhs',
      description: 'South India leadership camp focusing on raising leaders from Karnataka and neighboring states.',
      focus: 'Leadership training and church planting',
      needs: ['Camp facility', 'Training materials', 'Speaker arrangements', 'Local coordination'],
      status: 'Planning Phase'
    }
  ];

  const eventTypes = [
    {
      title: 'Youth Camps',
      icon: '🎯',
      description: 'Dynamic camps for young people focused on spiritual growth, leadership, and fellowship.',
      frequency: '2-3 times per year'
    },
    {
      title: 'Leadership Conferences',
      icon: '👑',
      description: 'Training and equipping conferences for current and emerging ministry leaders.',
      frequency: 'Annual'
    },
    {
      title: 'Prayer Summits',
      icon: '🙏',
      description: 'Intensive prayer gatherings seeking God\'s direction and intervention.',
      frequency: 'Quarterly'
    },
    {
      title: 'Outreach Events',
      icon: '🌍',
      description: 'Community outreach programs taking the gospel to local communities.',
      frequency: 'Monthly'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Events & Camps"
        subtitle="Life-changing encounters and transformative gatherings"
        buttons={heroButtons}
      />

      {/* Past Events Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Past Youth Camps"
          subtitle="Celebrating God's faithfulness in our previous events"
        />
        
        <div className="space-y-8">
          {pastCamps.map((camp, index) => (
            <Card key={index} className="border-l-4 border-ijem-gold">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-1/4">
                  <div className="text-center lg:text-left">
                    <h3 className="text-2xl font-serif font-bold text-ijem-blue mb-1">
                      {camp.name}
                    </h3>
                    <div className="text-ijem-gold font-semibold mb-1">{camp.location}</div>
                    <div className="text-gray-500 text-sm">{camp.year}</div>
                    <div className="mt-2 text-sm text-gray-600">
                      <span className="font-semibold">Attendees:</span> {camp.attendees}
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-3/4">
                  <p className="text-gray-700 mb-4">{camp.description}</p>
                  <div className="mb-3">
                    <h4 className="font-semibold text-ijem-blue mb-2">Highlights:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {camp.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center space-x-1">
                          <span className="text-ijem-gold text-sm">✓</span>
                          <span className="text-sm text-gray-600">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Upcoming Events Section */}
      <Section>
        <SectionHeader
          title="Upcoming Camps"
          subtitle="Join us for these upcoming life-changing events"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {upcomingCamps.map((camp, index) => (
            <Card key={index} className="h-full border-2 border-ijem-gold/30">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-serif font-bold text-ijem-blue">
                    {camp.name}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    camp.status === 'Fundraising' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {camp.status}
                  </span>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <div><span className="font-semibold">Location:</span> {camp.location}</div>
                  <div><span className="font-semibold">Date:</span> {camp.date}</div>
                  <div><span className="font-semibold">Estimated Cost:</span> {camp.estimatedCost}</div>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-gray-700 mb-4">{camp.description}</p>
                <div className="mb-4">
                  <h4 className="font-semibold text-ijem-blue mb-2">Focus:</h4>
                  <p className="text-gray-600 text-sm">{camp.focus}</p>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold text-ijem-blue mb-2">Needs:</h4>
                  <div className="grid grid-cols-2 gap-1">
                    {camp.needs.map((need, idx) => (
                      <div key={idx} className="flex items-center space-x-1">
                        <span className="text-ijem-gold text-sm">•</span>
                        <span className="text-sm text-gray-600">{need}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button className="w-full btn-primary">
                  Support This Camp
                </button>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Event Types Section */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Types of Events"
            subtitle="Diverse gatherings for different needs and purposes"
            className="text-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {eventTypes.map((type, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-4xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-ijem-gold">{type.title}</h3>
                <p className="text-gray-200 text-sm mb-3">{type.description}</p>
                <div className="text-xs text-gray-300">
                  Frequency: {type.frequency}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Event Impact Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Event Impact"
          subtitle="The difference our events make in lives and communities"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="text-center">
            <div className="text-4xl font-bold text-ijem-blue mb-2">1000+</div>
            <h3 className="text-lg font-semibold text-ijem-blue mb-1">Lives Impacted</h3>
            <p className="text-gray-600 text-sm">Youth and leaders transformed through our events</p>
          </Card>
          
          <Card className="text-center">
            <div className="text-4xl font-bold text-ijem-blue mb-2">10+</div>
            <h3 className="text-lg font-semibold text-ijem-blue mb-1">Major Events</h3>
            <p className="text-gray-600 text-sm">Large-scale camps and conferences conducted</p>
          </Card>
          
          <Card className="text-center">
            <div className="text-4xl font-bold text-ijem-blue mb-2">15+</div>
            <h3 className="text-lg font-semibold text-ijem-blue mb-1">Cities Reached</h3>
            <p className="text-gray-600 text-sm">Different locations hosting our events</p>
          </Card>
        </div>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto">
          <Card className="bg-ijem-blue/5">
            <CardBody className="text-center">
              <p className="text-lg text-gray-700 italic mb-4">
                "The youth camp completely changed my life. I encountered God in a powerful way 
                and discovered my purpose. Now I'm serving as a youth leader in my local church."
              </p>
              <p className="text-ijem-gold font-semibold">- Camp Participant, 2024</p>
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* Get Involved Section */}
      <Section>
        <div className="text-center">
          <SectionHeader
            title="Get Involved in Our Events"
            subtitle="Multiple ways to participate and support"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <div className="text-3xl mb-3">🎟️</div>
              <h3 className="text-lg font-semibold text-ijem-blue mb-2">Attend Events</h3>
              <p className="text-gray-600 text-sm mb-4">Join our upcoming camps and conferences</p>
              <a href="/contact" className="btn-secondary text-sm">
                Register Now
              </a>
            </Card>
            
            <Card className="text-center">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="text-lg font-semibold text-ijem-blue mb-2">Volunteer Team</h3>
              <p className="text-gray-600 text-sm mb-4">Serve in event organization and management</p>
              <a href="/contact" className="btn-secondary text-sm">
                Join Team
              </a>
            </Card>
            
            <Card className="text-center">
              <div className="text-3xl mb-3">💝</div>
              <h3 className="text-lg font-semibold text-ijem-blue mb-2">Sponsor Events</h3>
              <p className="text-gray-600 text-sm mb-4">Support events financially and make them possible</p>
              <a href="/donation" className="btn-secondary text-sm">
                Sponsor Now
              </a>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Events;
