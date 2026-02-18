import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-gray-200/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-red-600">
            <Icon name="Heart" className="w-6 h-6" />
            <span>BloodConnect</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-800 hover:text-red-600 transition-colors">Home</Link>
            <Link to="/login" className="text-gray-800 hover:text-red-600 transition-colors">Login</Link>
            <Link to="/dashboard" className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">Dashboard</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-red-600 mb-4">
              <Icon name="Heart" className="w-6 h-6" />
              <span>BloodConnect</span>
            </div>
            <p className="text-gray-600">Connecting donors with those in need to save lives together.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/" className="hover:text-red-600 transition-colors">Home</Link></li>
              <li><Link to="/login" className="hover:text-red-600 transition-colors">Login</Link></li>
              <li><Link to="/dashboard" className="hover:text-red-600 transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Support</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-red-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Connect</h4>
            <div className="flex gap-3">
              <a href="#" className="text-gray-600 hover:text-red-600 transition-colors"><Icon name="Facebook" className="w-5 h-5" /></a>
              <a href="#" className="text-gray-600 hover:text-red-600 transition-colors"><Icon name="Twitter" className="w-5 h-5" /></a>
              <a href="#" className="text-gray-600 hover:text-red-600 transition-colors"><Icon name="Instagram" className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-600">
          <p>&copy; 2024 BloodConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const ContactForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: '',
    urgency: 'normal'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: '',
      email: '',
      category: '',
      subject: '',
      message: '',
      urgency: 'normal'
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Icon name="Send" className="w-6 h-6 text-red-600" />
        Contact Us
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            >
              <option value="">Select Category</option>
              <option value="general">General Inquiry</option>
              <option value="donation">Blood Donation</option>
              <option value="request">Blood Request</option>
              <option value="technical">Technical Support</option>
              <option value="partnership">Partnership</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="normal">Normal</option>
              <option value="high">High Priority</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows="5"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

const SupportInfo = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Support Information</h2>
      
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <Icon name="Phone" className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Emergency Hotline</h3>
            <p className="text-gray-600">Available 24/7 for blood emergencies</p>
            <p className="text-xl font-bold text-red-600 mt-1">1-800-BLOOD-NOW</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Icon name="Mail" className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">General Support</h3>
            <p className="text-gray-600">For general inquiries and support</p>
            <p className="text-lg font-medium text-blue-600 mt-1">support@bloodconnect.org</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <Icon name="Clock" className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Support Hours</h3>
            <p className="text-gray-600">Monday - Friday: 8AM - 8PM EST</p>
            <p className="text-gray-600">Saturday - Sunday: 9AM - 5PM EST</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
            <Icon name="MessageCircle" className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Live Chat</h3>
            <p className="text-gray-600">Available during business hours</p>
            <button className="mt-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
              Start Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const OfficeLocations = () => {
  const offices = [
    {
      city: 'New York',
      address: '123 Broadway, Suite 456, New York, NY 10001',
      phone: '(555) 123-4567',
      hours: 'Mon-Fri: 9AM-6PM',
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    {
      city: 'Los Angeles',
      address: '789 Sunset Blvd, Los Angeles, CA 90028',
      phone: '(555) 987-6543',
      hours: 'Mon-Fri: 9AM-6PM',
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    {
      city: 'Chicago',
      address: '321 Michigan Ave, Chicago, IL 60601',
      phone: '(555) 456-7890',
      hours: 'Mon-Fri: 9AM-6PM',
      coordinates: { lat: 41.8781, lng: -87.6298 }
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Office Locations</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        {offices.map((office, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{office.city} Office</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Icon name="MapPin" className="w-5 h-5 text-red-600 mt-1" />
                <p className="text-gray-600 text-sm">{office.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Icon name="Phone" className="w-5 h-5 text-blue-600" />
                <p className="text-blue-600 font-medium">{office.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Icon name="Clock" className="w-5 h-5 text-green-600" />
                <p className="text-gray-600 text-sm">{office.hours}</p>
              </div>
            </div>
            <button className="mt-4 w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              Get Directions
            </button>
          </div>
        ))}
      </div>
      
      <div className="mt-8 h-64 bg-gray-100 rounded-lg relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&h=300&fit=crop&auto=format"
          alt="Office locations map"
          className="w-full h-full object-cover opacity-50"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x300/1a1a2e/eaeaea?text=Map'; }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Icon name="MapPin" className="w-12 h-12 text-red-600 mx-auto mb-2" />
            <p className="text-gray-700 font-medium">Interactive Map View</p>
            <p className="text-sm text-gray-600">Office locations will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How quickly will I receive a response?",
      answer: "We typically respond to general inquiries within 24-48 hours. Emergency requests are prioritized and handled within 2-4 hours."
    },
    {
      question: "Can I contact you for emergency blood requests?",
      answer: "Yes! Our emergency hotline (1-800-BLOOD-NOW) is available 24/7 for urgent blood requests. You can also select 'Emergency' urgency in the contact form."
    },
    {
      question: "What information should I include in my message?",
      answer: "Please include your contact details, the nature of your inquiry, and any relevant information such as blood type, location, or urgency level. The more details you provide, the better we can assist you."
    },
    {
      question: "Do you offer multilingual support?",
      answer: "Yes, we offer support in English, Spanish, French, and Mandarin. Please indicate your preferred language in your message."
    },
    {
      question: "Can I visit your offices in person?",
      answer: "Yes, our offices are open Monday-Friday 9AM-6PM. We recommend scheduling an appointment for non-urgent matters to ensure someone is available to assist you."
    },
    {
      question: "How do I become a partner organization?",
      answer: "Please select 'Partnership' as your category and provide details about your organization. Our partnerships team will contact you within 2 business days."
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              <Icon 
                name={openIndex === index ? "ChevronUp" : "ChevronDown"} 
                className="w-5 h-5 text-gray-500" 
              />
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4">
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const ContactUs = () => {
  const handleFormSubmit = async (formData) => {
    // TODO: connect API endpoint /api/contact/submit
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will respond within 24-48 hours.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Contact Us</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're here to help. Reach out to us for any questions, concerns, or support needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <ContactForm onSubmit={handleFormSubmit} />
            <SupportInfo />
          </div>

          <OfficeLocations />
          
          <div className="mt-12">
            <FAQSection />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactUs;