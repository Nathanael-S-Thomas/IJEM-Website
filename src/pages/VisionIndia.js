import React from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';

const VisionIndia = () => {
  const heroButtons = [
    { to: '/donation', text: 'Support Vision India', primary: true },
    { to: '/contact', text: 'Join the Movement', primary: false },
  ];

  const visionGoals = [
    {
      title: '10 Evangelists Per District',
      description: 'Deploying trained evangelists in every district to spread the gospel and establish local communities of faith.',
      target: '766 Districts × 10 = 7,660 Evangelists',
      current: '250+ Evangelists',
      progress: 35,
      icon: '🎯'
    },
    {
      title: '19,500 Leaders Nationwide',
      description: 'Raising and equipping leaders across India who will impact their communities and multiply the ministry.',
      target: '19,500 Leaders',
      current: '500+ Leaders Trained',
      progress: 25,
      icon: '👑'
    },
    {
      title: 'Church Planting Movement',
      description: 'Establishing vibrant, reproducing churches in every district that will transform communities.',
      target: '766 District Churches',
      current: '25+ Churches Planted',
      progress: 20,
      icon: '⛪'
    },
    {
      title: 'Youth Transformation',
      description: 'Reaching and transforming the youth of India who represent the future of the nation.',
      target: '1 Million Youth',
      current: '10,000+ Youth Reached',
      progress: 15,
      icon: '🎓'
    }
  ];

  const strategy = [
    {
      title: 'Leadership Training',
      description: 'Comprehensive training programs to equip leaders with biblical knowledge, practical skills, and spiritual formation.',
      phases: [
        'Phase 1: Foundation Training (3 months)',
        'Phase 2: Advanced Leadership (6 months)',
        'Phase 3: Specialized Ministry (12 months)'
      ],
      icon: '📚'
    },
    {
      title: 'Church Planting',
      description: 'Strategic church planting initiative focusing on unreached districts and communities.',
      phases: [
        'Phase 1: Research & Assessment',
        'Phase 2: Team Deployment',
        'Phase 3: Church Establishment',
        'Phase 4: Leadership Transfer'
      ],
      icon: '🏗️'
    },
    {
      title: 'Youth Engagement',
      description: 'Multi-faceted approach to reach and transform young people through camps, education, and mentorship.',
      phases: [
        'Phase 1: Youth Camps Programs',
        'Phase 2: Educational Support',
        'Phase 3: Leadership Development',
        'Phase 4: Career Guidance'
      ],
      icon: '🎯'
    },
    {
      title: 'Community Development',
      description: 'Holistic community development addressing spiritual, educational, and social needs.',
      phases: [
        'Phase 1: Needs Assessment',
        'Phase 2: Program Implementation',
        'Phase 3: Local Leadership Training',
        'Phase 4: Sustainable Handover'
      ],
      icon: '🌱'
    }
  ];

  const impactAreas = [
    {
      state: 'Uttar Pradesh',
      districts: 75,
      evangelists: 120,
      churches: 8,
      leaders: 80,
      status: 'Active'
    },
    {
      state: 'Madhya Pradesh',
      districts: 52,
      evangelists: 45,
      churches: 5,
      leaders: 35,
      status: 'Growing'
    },
    {
      state: 'Bihar',
      districts: 38,
      evangelists: 30,
      churches: 3,
      leaders: 25,
      status: 'Developing'
    },
    {
      state: 'Rajasthan',
      districts: 33,
      evangelists: 25,
      churches: 4,
      leaders: 20,
      status: 'Growing'
    },
    {
      state: 'Gujarat',
      districts: 33,
      evangelists: 20,
      churches: 2,
      leaders: 18,
      status: 'Developing'
    },
    {
      state: 'Maharashtra',
      districts: 36,
      evangelists: 15,
      churches: 2,
      leaders: 15,
      status: 'Starting'
    }
  ];

  const getProgressColor = (progress) => {
    if (progress >= 70) return 'bg-green-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Growing': return 'bg-blue-100 text-blue-800';
      case 'Developing': return 'bg-yellow-100 text-yellow-800';
      case 'Starting': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="India for Jesus, One District at a Time"
        subtitle="A bold vision to reach every district in India with the gospel"
        buttons={heroButtons}
      />

      {/* Vision Overview */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Our Vision for India"
          subtitle="A comprehensive strategy to transform India through the gospel"
        />
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-8 border-l-4 border-ijem-gold">
            <h3 className="text-2xl font-serif font-bold text-ijem-blue mb-4">
              The Vision
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              To see India transformed by the gospel through a strategic movement that places 
              trained evangelists and leaders in every district, establishing vibrant communities 
              of faith that will impact generations to come.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-ijem-gold mb-2">766</div>
                <div className="text-gray-600">Districts in India</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-ijem-gold mb-2">19,500</div>
                <div className="text-gray-600">Leaders to be Raised</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Goals Progress */}
      <Section>
        <SectionHeader
          title="Vision Goals & Progress"
          subtitle="Tracking our journey toward nationwide impact"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visionGoals.map((goal, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{goal.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-ijem-blue mb-2">
                      {goal.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{goal.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Target:</span>
                    <span className="font-semibold text-ijem-blue">{goal.target}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Current:</span>
                    <span className="font-semibold text-ijem-gold">{goal.current}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`${getProgressColor(goal.progress)} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-center text-sm font-semibold text-gray-600">
                    {goal.progress}% Complete
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Strategy Section */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Our Strategy"
            subtitle="Four-pillar approach to achieve the vision"
            className="text-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {strategy.map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl mb-4 text-center">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-ijem-gold text-center">
                  {item.title}
                </h3>
                <p className="text-gray-200 text-sm mb-4 text-center">{item.description}</p>
                <div className="space-y-2">
                  {item.phases.map((phase, idx) => (
                    <div key={idx} className="text-xs text-gray-300 flex items-center space-x-2">
                      <span className="text-ijem-gold">•</span>
                      <span>{phase}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* State-wise Impact */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="State-wise Impact"
          subtitle="Current presence and progress across different states"
        />
        
        <div className="overflow-x-auto">
          <div className="min-w-full">
            <div className="grid grid-cols-1 gap-4">
              {impactAreas.map((area, index) => (
                <Card key={index}>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div>
                        <h3 className="text-lg font-semibold text-ijem-blue">{area.state}</h3>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(area.status)}`}>
                          {area.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="text-center">
                        <div className="font-semibold text-ijem-blue">{area.districts}</div>
                        <div className="text-gray-600">Districts</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-ijem-blue">{area.evangelists}</div>
                        <div className="text-gray-600">Evangelists</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-ijem-blue">{area.churches}</div>
                        <div className="text-gray-600">Churches</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-ijem-blue">{area.leaders}</div>
                        <div className="text-gray-600">Leaders</div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Currently active in 6 states with plans to expand to 15+ states by 2026
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-ijem-gold">6</div>
              <div className="text-sm text-gray-600">Active States</div>
            </div>
            <div className="bg-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-ijem-gold">267</div>
              <div className="text-sm text-gray-600">Districts Covered</div>
            </div>
            <div className="bg-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-ijem-gold">255</div>
              <div className="text-sm text-gray-600">Evangelists Deployed</div>
            </div>
            <div className="bg-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-ijem-gold">24</div>
              <div className="text-sm text-gray-600">Churches Planted</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <SectionHeader
          title="Implementation Timeline"
          subtitle="Our phased approach to achieve the vision"
        />
        
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            <Card className="border-l-4 border-green-500">
              <div className="flex items-start space-x-4">
                <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ijem-blue mb-1">Phase 1: Foundation (2020-2023)</h3>
                  <p className="text-gray-600 text-sm">Established ministry base, trained initial leaders, planted model churches in key districts</p>
                </div>
              </div>
            </Card>

            <Card className="border-l-4 border-blue-500">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ijem-blue mb-1">Phase 2: Expansion (2024-2026)</h3>
                  <p className="text-gray-600 text-sm">Scale to 15 states, deploy 1,000+ evangelists, establish 100+ churches</p>
                </div>
              </div>
            </Card>

            <Card className="border-l-4 border-yellow-500">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ijem-blue mb-1">Phase 3: Multiplication (2027-2030)</h3>
                  <p className="text-gray-600 text-sm">Cover all major states, deploy 5,000+ evangelists, establish 500+ churches</p>
                </div>
              </div>
            </Card>

            <Card className="border-l-4 border-purple-500">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ijem-blue mb-1">Phase 4: Nationwide Impact (2031-2035)</h3>
                  <p className="text-gray-600 text-sm">Achieve vision of 10 evangelists per district, 19,500 leaders nationwide</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Call to Action */}
      <Section bg="bg-gradient-to-r from-ijem-blue to-ijem-blue/90">
        <div className="text-center text-white py-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Join the Vision India Movement
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Be part of this historic movement to transform India for Christ. 
            Your partnership, prayers, and support can help us reach every district.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">🙏</div>
              <h3 className="text-lg font-semibold mb-2 text-ijem-gold">Pray</h3>
              <p className="text-gray-200 text-sm">Join our prayer team for Vision India</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">💝</div>
              <h3 className="text-lg font-semibold mb-2 text-ijem-gold">Give</h3>
              <p className="text-gray-200 text-sm">Support evangelists and church planting</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="text-lg font-semibold mb-2 text-ijem-gold">Go</h3>
              <p className="text-gray-200 text-sm">Join as evangelist or ministry partner</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/donation" className="btn-primary">
              Support Vision India
            </a>
            <a href="/contact" className="btn-secondary">
              Get Involved
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default VisionIndia;
