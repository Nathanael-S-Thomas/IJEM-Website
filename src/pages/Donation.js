import React, { useState } from 'react';
import Hero from '../components/Hero';
import Section, { SectionHeader } from '../components/Section';
import Card, { CardHeader, CardBody } from '../components/Card';

const Donation = () => {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState('general');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    pan: '',
    anonymous: false
  });

  const heroButtons = [
    { to: '#donate-form', text: 'Donate Now', primary: true },
    { to: '/contact', text: 'Other Ways to Give', primary: false },
  ];

  const predefinedAmounts = ['500', '1000', '2500', '5000', '10000', '25000'];

  const ministryNeeds = [
    {
      title: 'Youth Camps',
      description: 'Support our youth camps that transform young lives through encounters with God.',
      icon: '🏕️',
      currentNeed: '₹6 Lakhs for Delhi Camp',
      impact: '300+ youth will be impacted'
    },
    {
      title: 'Tuition Programs',
      description: 'Help provide free education to underprivileged children and youth.',
      icon: '📚',
      currentNeed: '₹2 Lakhs monthly',
      impact: '200+ students benefit'
    },
    {
      title: 'Bible College',
      description: 'Support the training of future leaders and ministers.',
      icon: '⛪',
      currentNeed: '₹5 Lakhs for infrastructure',
      impact: '50 leaders trained annually'
    },
    {
      title: 'Travel Expenses',
      description: 'Enable our team to travel to remote areas for ministry and outreach.',
      icon: '✈️',
      currentNeed: '₹3 Lakhs quarterly',
      impact: '15+ locations reached'
    },
    {
      title: 'VBS Programs',
      description: 'Support Vacation Bible School programs reaching thousands of children.',
      icon: '🧒',
      currentNeed: '₹10 Lakhs for 2026',
      impact: '10,000+ children reached'
    },
    {
      title: 'Church Planting',
      description: 'Help establish new churches in unreached areas.',
      icon: '🏗️',
      currentNeed: '₹8 Lakhs per church',
      impact: 'New community of faith established'
    }
  ];

  const donationTypes = [
    { value: 'general', label: 'General Donation', description: 'Support where most needed' },
    { value: 'youth', label: 'Youth Ministry', description: 'Support youth camps and programs' },
    { value: 'vbs', label: 'VBS Program', description: 'Support children\'s ministry' },
    { value: 'education', label: 'Education', description: 'Support tuition programs' },
    { value: 'church', label: 'Church Planting', description: 'Support new churches' },
    { value: 'vision', label: 'Vision India', description: 'Support nationwide vision' }
  ];

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setSelectedAmount('');
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleDonation = (e) => {
    e.preventDefault();
    const amount = selectedAmount || customAmount;
    if (!amount) {
      alert('Please select or enter a donation amount');
      return;
    }
    
    // Handle donation submission
    alert(`Thank you for your donation of ₹${amount}! This is a demo. In production, this would process your payment.`);
  };

  const PaymentButton = ({ method, icon, label }) => (
    <button
      onClick={() => setPaymentMethod(method)}
      className={`flex items-center justify-center space-x-2 p-4 rounded-lg border-2 transition-all duration-300 ${
        paymentMethod === method
          ? 'border-ijem-gold bg-ijem-gold/10'
          : 'border-gray-300 hover:border-ijem-gold'
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Support Our Ministry"
        subtitle="Your partnership helps us transform lives and advance God's kingdom"
        buttons={heroButtons}
      />

      {/* Ministry Needs Section */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Current Ministry Needs"
          subtitle="Specific opportunities to make an impact"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ministryNeeds.map((need, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="text-center">
                  <div className="text-4xl mb-3">{need.icon}</div>
                  <h3 className="text-lg font-semibold text-ijem-blue mb-2">{need.title}</h3>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 text-sm mb-3">{need.description}</p>
                <div className="bg-ijem-blue/5 rounded-lg p-3 mb-3">
                  <div className="text-xs text-gray-600 mb-1">Current Need:</div>
                  <div className="font-semibold text-ijem-blue text-sm">{need.currentNeed}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-600">Impact:</div>
                  <div className="text-sm text-ijem-gold font-medium">{need.impact}</div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Donation Form Section */}
      <Section id="donate-form">
        <SectionHeader
          title="Make a Donation"
          subtitle="Your generous partnership makes our ministry possible"
        />
        
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <h3 className="text-2xl font-serif font-bold text-ijem-blue text-center">
                Donation Details
              </h3>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleDonation} className="space-y-6">
                {/* Donation Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Donation Type
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {donationTypes.map((type) => (
                      <label
                        key={type.value}
                        className={`flex items-start space-x-2 p-3 rounded-lg border cursor-pointer transition-all duration-300 ${
                          donationType === type.value
                            ? 'border-ijem-gold bg-ijem-gold/10'
                            : 'border-gray-300 hover:border-ijem-gold'
                        }`}
                      >
                        <input
                          type="radio"
                          name="donationType"
                          value={type.value}
                          checked={donationType === type.value}
                          onChange={(e) => setDonationType(e.target.value)}
                          className="mt-1"
                        />
                        <div>
                          <div className="font-medium text-ijem-blue">{type.label}</div>
                          <div className="text-xs text-gray-600">{type.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Amount Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Amount (₹)
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-3">
                    {predefinedAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => handleAmountSelect(amount)}
                        className={`p-3 rounded-lg border transition-all duration-300 ${
                          selectedAmount === amount
                            ? 'border-ijem-gold bg-ijem-gold text-ijem-blue font-semibold'
                            : 'border-gray-300 hover:border-ijem-gold'
                        }`}
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    placeholder="Enter custom amount"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                  />
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <PaymentButton method="upi" icon="📱" label="UPI Payment" />
                    <PaymentButton method="card" icon="💳" label="Credit/Debit Card" />
                    <PaymentButton method="netbanking" icon="🏦" label="Net Banking" />
                    <PaymentButton method="wallet" icon="💰" label="Digital Wallet" />
                  </div>
                </div>

                {/* Personal Information */}
                <div className="border-t pt-6">
                  <h4 className="font-semibold text-ijem-blue mb-4">Personal Information</h4>
                  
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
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
                        PAN Card (for 80G benefit)
                      </label>
                      <input
                        type="text"
                        name="pan"
                        value={formData.pan}
                        onChange={handleInputChange}
                        placeholder="Optional"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={2}
                      placeholder="Optional"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ijem-gold"
                    ></textarea>
                  </div>

                  <div className="mt-4">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        name="anonymous"
                        checked={formData.anonymous}
                        onChange={handleInputChange}
                        className="rounded text-ijem-gold focus:ring-ijem-gold"
                      />
                      <span className="text-sm text-gray-700">Make this donation anonymous</span>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <button type="submit" className="w-full btn-primary">
                  Proceed to Payment
                </button>

                <p className="text-xs text-gray-500 text-center">
                  This is a demo form. In production, you would be redirected to a secure payment gateway.
                </p>
              </form>
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* Other Ways to Give */}
      <Section bg="bg-ijem-blue">
        <div className="text-center text-white">
          <SectionHeader
            title="Other Ways to Give"
            subtitle="Multiple options to support our ministry"
            className="text-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">🏦</div>
              <h3 className="text-lg font-semibold mb-2 text-ijem-gold">Bank Transfer</h3>
              <p className="text-gray-200 text-sm mb-3">Direct bank transfer to our ministry account</p>
              <button className="text-ijem-gold text-sm underline hover:no-underline">
                View Account Details
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">📱</div>
              <h3 className="text-lg font-semibold mb-2 text-ijem-gold">UPI/GPay</h3>
              <p className="text-gray-200 text-sm mb-3">Scan QR code or use UPI ID</p>
              <button className="text-ijem-gold text-sm underline hover:no-underline">
                Show UPI Details
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">💼</div>
              <h3 className="text-lg font-semibold mb-2 text-ijem-gold">Corporate Partnership</h3>
              <p className="text-gray-200 text-sm mb-3">CSR partnerships and corporate giving</p>
              <button className="text-ijem-gold text-sm underline hover:no-underline">
                Learn More
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">🎁</div>
              <h3 className="text-lg font-semibold mb-2 text-ijem-gold">In-Kind Donations</h3>
              <p className="text-gray-200 text-sm mb-3">Materials, equipment, and services</p>
              <button className="text-ijem-gold text-sm underline hover:no-underline">
                View Needs List
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Tax Benefits */}
      <Section bg="bg-ijem-light">
        <SectionHeader
          title="Tax Benefits"
          subtitle="Your donations are eligible for tax deduction under 80G"
        />
        
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-ijem-blue mb-3">80G Tax Benefit</h3>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>50% tax deduction on donated amount</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>Valid PAN card required for claiming benefit</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>Receipt will be provided for all donations</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>Applicable for Indian taxpayers only</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-ijem-blue mb-3">International Donations</h3>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>FCRA registration available</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>Wire transfer facilities</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>Tax benefits may vary by country</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-ijem-gold mt-1">✓</span>
                      <span>Dedicated international support team</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-ijem-blue/5 rounded-lg text-center">
                <p className="text-sm text-gray-600">
                  For any donation-related queries, please contact us at 
                  <span className="text-ijem-blue font-semibold"> ijemfornations@gmail.com</span> 
                  or call <span className="text-ijem-blue font-semibold">+91 9946333012</span>
                </p>
              </div>
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* Impact Statement */}
      <Section>
        <div className="text-center">
          <SectionHeader
            title="Your Impact"
            subtitle="How your donation transforms lives"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-3">🎓</div>
              <h3 className="text-lg font-semibold text-ijem-blue mb-2">₹1,000</h3>
              <p className="text-gray-600 text-sm">Supports one child's education for a month</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl mb-3">🏕️</div>
              <h3 className="text-lg font-semibold text-ijem-blue mb-2">₹2,500</h3>
              <p className="text-gray-600 text-sm">Sends one youth to camp for transformation</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl mb-3">⛪</div>
              <h3 className="text-lg font-semibold text-ijem-blue mb-2">₹5,000</h3>
              <p className="text-gray-600 text-sm">Supports church planting for a month</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Donation;
