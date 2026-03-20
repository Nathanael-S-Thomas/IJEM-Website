import React, { useState } from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    interest: 'general'
  });

  const heroButtons = [
    { to: 'tel:+919946333012', text: 'Call Us', primary: true },
    { to: 'mailto:ijemfornations@gmail.com', text: 'Email Us', primary: false },
  ];

  const contactInfo = [
    {
      icon: '📞',
      title: 'Phone',
      details: ['+91 9946333012'],
      action: 'Call Now',
      link: 'tel:+919946333012'
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['ijemfornations@gmail.com'],
      action: 'Send Email',
      link: 'mailto:ijemfornations@gmail.com'
    },
    {
      icon: '📍',
      title: 'Address',
      details: [
        'In Jesus Ever Ministries',
        'Uttar Pradesh, India',
        'Postal Code: 000000'
      ],
      action: 'Get Directions',
      link: '#'
    },
    {
      icon: '⏰',
      title: 'Office Hours',
      details: [
        'Monday - Friday: 9:00 AM - 6:00 PM',
        'Saturday: 9:00 AM - 2:00 PM',
        'Sunday: Closed'
      ],
      action: 'Schedule Visit',
      link: '#'
    }
  ];

  const contactReasons = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'prayer', label: 'Prayer Request' },
    { value: 'volunteer', label: 'Volunteer Opportunities' },
    { value: 'partnership', label: 'Partnership Inquiry' },
    { value: 'donation', label: 'Donation Questions' },
    { value: 'events', label: 'Event Registration' },
    { value: 'vbs', label: 'VBS Program Booking' },
    { value: 'media', label: 'Media & Press' }
  ];

  const officeLocations = [
    {
      city: 'Head Office - Uttar Pradesh',
      address: 'Main Ministry Campus',
      phone: '+91 9946333012',
      email: 'ijemfornations@gmail.com',
      services: ['Administration', 'Leadership Training', 'Main Church Services']
    },
    {
      city: 'Delhi NCR Office',
      address: 'Regional Ministry Center',
      phone: '+91 9946333012',
      email: 'ijemfornations@gmail.com',
      services: ['North India Operations', 'Youth Programs', 'Event Coordination']
    },
    {
      city: 'South India Office',
      address: 'Regional Ministry Center',
      phone: '+91 9946333012',
      email: 'ijemfornations@gmail.com',
      services: ['South India Operations', 'VBS Programs', 'Church Planting']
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
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      interest: 'general'
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with our team."
        buttons={heroButtons}
      />

      {/* Contact Information */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Get in Touch"
          subtitle="Multiple ways to reach us"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <Card key={index} className="text-center h-full">
              <CardHeader>
                <div className="text-4xl mb-3">{info.icon}</div>
                <h3 className="text-lg font-semibold text-ijem-blue mb-2">{info.title}</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                  ))}
                </div>
                <a
                  href={info.link}
                  className="inline-block btn-secondary text-sm"
                >
                  {info.action}
                </a>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact Form */}
      <Section>
        <SectionHeader
          title="Send Us a Message"
          subtitle="Fill out the form below and we'll get back to you soon"
        />
        
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <h3 className="text-2xl font-serif font-bold text-ijem-blue text-center">
                Contact Form
              </h3>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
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
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Area of Interest *
                    </label>
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    >
                      {contactReasons.map((reason) => (
                        <option key={reason.value} value={reason.value}>
                          {reason.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Brief subject of your message"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    placeholder="Please share your message, prayer request, or inquiry..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                  ></textarea>
                </div>

                <button type="submit" className="w-full btn-primary">
                  Send Message
                </button>

                <p className="text-xs text-gray-500 text-center">
                  We typically respond within 24-48 hours during business days.
                </p>
              </form>
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* Office Locations */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Our Office Locations"
            subtitle="Find us across India"
            className="text-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {officeLocations.map((office, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-ijem-gold">{office.city}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start space-x-2">
                    <span className="text-ijem-gold">📍</span>
                    <span className="text-gray-200">{office.address}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-ijem-gold">📞</span>
                    <span className="text-gray-200">{office.phone}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-ijem-gold">✉️</span>
                    <span className="text-gray-200">{office.email}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <div className="text-xs text-gray-300 mb-2">Services:</div>
                  <div className="space-y-1">
                    {office.services.map((service, idx) => (
                      <div key={idx} className="text-xs text-gray-200">• {service}</div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Quick Connect */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Quick Connect"
          subtitle="Connect with us on social media"
        />
        
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-ijem-blue mb-2">Follow Us</h3>
                <p className="text-gray-600 text-sm">Stay updated with our latest news and events</p>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center space-x-2 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <span>f</span>
                    <span className="text-sm">Facebook</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 p-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors">
                    <span>𝕏</span>
                    <span className="text-sm">Twitter</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                    <span>📷</span>
                    <span className="text-sm">Instagram</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 p-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    <span>▶</span>
                    <span className="text-sm">YouTube</span>
                  </button>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-ijem-blue mb-2">Newsletter</h3>
                <p className="text-gray-600 text-sm">Subscribe to receive ministry updates and prayer requests</p>
              </CardHeader>
              <CardBody>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                  />
                  <button type="submit" className="w-full btn-secondary">
                    Subscribe
                  </button>
                </form>
              </CardBody>
            </Card>
          </div>
        </div>
      </Section>

      {/* Prayer Requests */}
      <Section>
        <div className="text-center">
          <SectionHeader
            title="Prayer Requests"
            subtitle="We believe in the power of prayer"
          />
          
          <div className="max-w-3xl mx-auto">
            <Card className="bg-ijem-blue/5">
              <CardBody className="text-center">
                <div className="text-4xl mb-4">🙏</div>
                <h3 className="text-xl font-semibold text-ijem-blue mb-3">
                  Submit Your Prayer Request
                </h3>
                <p className="text-gray-600 mb-6">
                  Our prayer team is committed to praying for your needs. 
                  Share your prayer requests with us, and we'll stand with you in prayer.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold text-ijem-blue mb-2">Emergency Prayer</h4>
                    <p className="text-gray-600 text-xs mb-2">For urgent prayer needs</p>
                    <a href="tel:+919946333012" className="btn-secondary text-xs">
                      Call Now
                    </a>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold text-ijem-blue mb-2">Online Prayer</h4>
                    <p className="text-gray-600 text-xs mb-2">Submit prayer request online</p>
                    <button className="btn-secondary text-xs">
                      Submit Request
                    </button>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Quick answers to common questions"
        />
        
        <div className="max-w-3xl mx-auto space-y-4">
          <Card>
            <CardBody>
              <h4 className="font-semibold text-ijem-blue mb-2">How can I volunteer with IJEM?</h4>
              <p className="text-gray-600 text-sm">
                You can volunteer by filling out our contact form and selecting "Volunteer Opportunities" 
                as your area of interest. Our team will get in touch with you about available opportunities.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <h4 className="font-semibold text-ijem-blue mb-2">How can I book a VBS program for my church?</h4>
              <p className="text-gray-600 text-sm">
                Visit our VBS Program page and fill out the booking form, or contact us directly 
                with your church details, preferred dates, and expected number of children.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <h4 className="font-semibold text-ijem-blue mb-2">Are donations tax-deductible?</h4>
              <p className="text-gray-600 text-sm">
                Yes, donations to IJEM are eligible for 80G tax deduction under Indian tax laws. 
                We provide receipts for all donations upon request.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <h4 className="font-semibold text-ijem-blue mb-2">How can I partner with Vision India?</h4>
              <p className="text-gray-600 text-sm">
                You can partner with Vision India through prayer support, financial contributions, 
                or by joining as an evangelist or ministry partner. Contact us for more details.
              </p>
            </CardBody>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default Contact;
