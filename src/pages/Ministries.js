import React from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';

const Ministries = () => {
  const heroButtons = [
    { to: '/contact', text: 'Get Involved', primary: true },
    { to: '/donation', text: 'Support Ministries', primary: false },
  ];

  const ministryAreas = [
    {
      title: 'Youth Ministry',
      icon: '🎯',
      description: 'Empowering young people to discover their purpose and become leaders in their generation.',
      features: [
        'Youth camps and retreats',
        'Leadership training programs',
        'Mentorship initiatives',
        'Fellowship gatherings'
      ],
      impact: '500+ youth impacted annually'
    },
    {
      title: 'Children Ministry',
      icon: '🏫',
      description: 'Nurturing children in faith and character through engaging programs and education.',
      features: [
        'Vacation Bible School (VBS)',
        'Sunday school programs',
        'Children\'s camps',
        'Educational support'
      ],
      impact: '1000+ children reached yearly'
    },
    {
      title: 'Leadership Development',
      icon: '👑',
      description: 'Training and equipping leaders who will impact their communities and nations.',
      features: [
        'Leadership conferences',
        'Discipleship programs',
        'Ministry training',
        'Leadership resources'
      ],
      impact: '200+ leaders trained'
    },
    {
      title: 'Nation Outreach',
      icon: '🌍',
      description: 'Taking the gospel to unreached communities and establishing churches across India.',
      features: [
        'Church planting',
        'Community outreach',
        'Mission trips',
        'Evangelism programs'
      ],
      impact: '25+ churches planted'
    }
  ];

  const programs = [
    {
      title: 'Tuition Programs',
      description: 'Educational support for underprivileged children and youth.',
      details: [
        'Free tuition classes',
        'Educational materials',
        'Career guidance',
        'Skill development'
      ],
      beneficiaries: '200+ students'
    },
    {
      title: 'Discipleship Training',
      description: 'Comprehensive discipleship programs for spiritual growth.',
      details: [
        'Bible study groups',
        'One-on-one mentoring',
        'Spiritual formation',
        'Leadership development'
      ],
      beneficiaries: '300+ disciples'
    },
    {
      title: 'Community Outreach',
      description: 'Serving communities through practical help and spiritual support.',
      details: [
        'Medical camps',
        'Food distribution',
        'Community service',
        'Family counseling'
      ],
      beneficiaries: '1000+ families'
    },
    {
      title: 'Education Sponsorship',
      description: 'Supporting education for deserving students from poor backgrounds.',
      details: [
        'School fee sponsorship',
        'Educational materials',
        'Career counseling',
        'Higher education support'
      ],
      beneficiaries: '50+ students'
    }
  ];

  const getInvolved = [
    {
      title: 'Volunteer',
      description: 'Join our team of dedicated volunteers serving in various ministries.',
      icon: '🤝'
    },
    {
      title: 'Partner',
      description: 'Become a ministry partner and support our work financially.',
      icon: '💝'
    },
    {
      title: 'Pray',
      description: 'Join our prayer team and intercede for our ministries and needs.',
      icon: '🙏'
    },
    {
      title: 'Participate',
      description: 'Attend our programs and events to experience what we do.',
      icon: '🎉'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Our Ministries"
        subtitle="Comprehensive ministry programs touching lives and transforming communities"
        buttons={heroButtons}
      />

      {/* Ministry Areas Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Ministry Areas"
          subtitle="Diverse ministries working together to fulfill our mission"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ministryAreas.map((ministry, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{ministry.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-serif font-bold text-ijem-blue mb-3">
                      {ministry.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{ministry.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <ul className="space-y-2 mb-4">
                  {ministry.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="text-ijem-gold">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-ijem-blue/10 rounded-lg p-3 text-center">
                  <div className="text-sm text-gray-600">Impact</div>
                  <div className="text-lg font-semibold text-ijem-blue">{ministry.impact}</div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Programs Section */}
      <Section>
        <SectionHeader
          title="Our Programs"
          subtitle="Specific initiatives designed to meet community needs"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <Card key={index} className="border-l-4 border-ijem-gold">
              <CardHeader>
                <h3 className="text-xl font-semibold text-ijem-blue mb-2">{program.title}</h3>
                <p className="text-gray-600">{program.description}</p>
              </CardHeader>
              <CardBody>
                <ul className="space-y-1 mb-4">
                  {program.details.map((detail, idx) => (
                    <li key={idx} className="text-sm text-gray-600">
                      • {detail}
                    </li>
                  ))}
                </ul>
                <div className="text-sm font-semibold text-ijem-gold">
                  Beneficiaries: {program.beneficiaries}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Ministry Approach Section */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Our Approach"
            subtitle="How we fulfill our ministry calling"
            className="text-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-4">📖</div>
              <h3 className="text-xl font-semibold mb-2 text-ijem-gold">Biblical Foundation</h3>
              <p className="text-gray-300">
                Rooted in Scripture and guided by biblical principles in all we do.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-2 text-ijem-gold">Love & Compassion</h3>
              <p className="text-gray-300">
                Serving with genuine love and compassion for those we reach.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-2 text-ijem-gold">Sustainable Growth</h3>
              <p className="text-gray-300">
                Building sustainable ministries that create lasting impact.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Get Involved Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Get Involved"
          subtitle="Multiple ways to partner with us in ministry"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {getInvolved.map((item, index) => (
            <Card key={index} className="text-center h-full">
              <CardHeader>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-semibold text-ijem-blue">{item.title}</h3>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/contact" className="btn-primary">
            Join Our Ministry Team
          </a>
        </div>
      </Section>

      {/* Testimonial Section */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader
            title="Ministry Impact"
            subtitle="Lives transformed through our various ministries"
          />
          
          <div className="bg-ijem-blue/10 rounded-lg p-8 mb-8">
            <p className="text-xl text-gray-700 italic mb-4">
              "Through IJEM's youth ministry, I discovered my purpose in Christ and now 
              I'm serving as a leader in my community. The transformation has been incredible!"
            </p>
            <p className="text-ijem-gold font-semibold">- Youth Ministry Participant</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-ijem-blue mb-1">15+</div>
              <div className="text-sm text-gray-600">States Reached</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-ijem-blue mb-1">25+</div>
              <div className="text-sm text-gray-600">Churches Planted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-ijem-blue mb-1">1000+</div>
              <div className="text-sm text-gray-600">Lives Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-ijem-blue mb-1">200+</div>
              <div className="text-sm text-gray-600">Leaders Trained</div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Ministries;
