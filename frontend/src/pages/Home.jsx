import React, { useState, useEffect } from 'react';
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

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop&auto=format"
          alt="Medical team in action"
          className="w-full h-full object-cover"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Hero'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent"></div>
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Be the <span className="text-red-600">Hero</span> Someone Needs
          </h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Every blood donation can save up to three lives. Join thousands of donors making a real difference in their communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/dashboard" className="px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300 hover:scale-105 shadow-lg">
              Register as Donor
            </Link>
            <Link to="/dashboard" className="px-8 py-4 bg-white text-red-600 border-2 border-red-600 rounded-lg hover:bg-red-50 transition-all duration-300 hover:scale-105">
              Request Blood
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Statistics = () => {
  const [stats, setStats] = useState({
    donors: 0,
    donations: 0,
    livesSaved: 0,
    hospitals: 0
  });

  useEffect(() => {
    // TODO: connect API endpoint /api/statistics
    const mockStats = {
      donors: 15420,
      donations: 28340,
      livesSaved: 85020,
      hospitals: 450
    };

    const animateValue = (key, end) => {
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(start + (end - start) * progress);
        
        setStats(prev => ({ ...prev, [key]: value }));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    };

    Object.entries(mockStats).forEach(([key, value]) => {
      animateValue(key, value);
    });
  }, []);

  const statItems = [
    { label: 'Active Donors', value: stats.donors, icon: 'Users' },
    { label: 'Blood Donations', value: stats.donations, icon: 'Heart' },
    { label: 'Lives Saved', value: stats.livesSaved, icon: 'LifeBuoy' },
    { label: 'Partner Hospitals', value: stats.hospitals, icon: 'Hospital' }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statItems.map((item, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <Icon name={item.icon} className="w-8 h-8 text-red-600" />
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {item.value.toLocaleString()}
              </div>
              <div className="text-gray-600">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedRequests = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const requests = [
    {
      id: 1,
      patientName: 'Sarah Johnson',
      bloodType: 'O-',
      urgency: 'Critical',
      hospital: 'City General Hospital',
      location: 'New York, NY',
      neededBy: 'Within 24 hours',
      description: 'Emergency surgery requires O- negative blood. Donors urgently needed.',
      image: 'photo-1559839734-2b71ea197ec2'
    },
    {
      id: 2,
      patientName: 'Michael Chen',
      bloodType: 'A+',
      urgency: 'High',
      hospital: 'St. Mary Medical Center',
      location: 'Los Angeles, CA',
      neededBy: 'Within 48 hours',
      description: 'Cancer patient undergoing chemotherapy needs platelet transfusion.',
      image: 'photo-1622253692010-333f2da6031d'
    },
    {
      id: 3,
      patientName: 'Emily Rodriguez',
      bloodType: 'B-',
      urgency: 'Moderate',
      hospital: 'Regional Medical Center',
      location: 'Chicago, IL',
      neededBy: 'Within 1 week',
      description: 'Pregnancy complications require blood transfusion preparation.',
      image: 'photo-1584464491033-06628f3a6b7b'
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/requests/featured
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % requests.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + requests.length) % requests.length);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Urgent Blood Requests</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real patients who need your help right now. Your donation could save a life today.
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {requests.map((request) => (
                <div key={request.id} className="w-full flex-shrink-0">
                  <div className="bg-white p-8 md:p-12">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getUrgencyColor(request.urgency)}`}>
                            {request.urgency} Priority
                          </span>
                          <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                            {request.bloodType} Required
                          </span>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                          Help {request.patientName}
                        </h3>
                        <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                          {request.description}
                        </p>
                        <div className="space-y-2 mb-6">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Icon name="MapPin" className="w-4 h-4" />
                            <span>{request.hospital}, {request.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Icon name="Clock" className="w-4 h-4" />
                            <span>Needed: {request.neededBy}</span>
                          </div>
                        </div>
                        <Link 
                          to="/dashboard"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300 hover:scale-105"
                        >
                          <Icon name="Heart" className="w-5 h-5" />
                          Donate Now
                        </Link>
                      </div>
                      <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
                        <img
                          src={`https://images.unsplash.com/${request.image}?w=600&h=400&fit=crop&auto=format`}
                          alt={request.patientName}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Patient'; }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <Icon name="ChevronLeft" className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <Icon name="ChevronRight" className="w-6 h-6 text-gray-600" />
          </button>
          
          <div className="flex justify-center mt-6 gap-2">
            {requests.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-red-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Jennifer Martinez',
      role: 'Blood Recipient',
      image: 'photo-1438761681033-6461ffad8d80',
      quote: 'Thanks to a generous donor, I received the blood transfusion that saved my life during surgery. I am forever grateful to BloodConnect for connecting me with my hero.',
      rating: 5
    },
    {
      id: 2,
      name: 'David Thompson',
      role: 'Regular Donor',
      image: 'photo-1472099645785-5658abf4ff4e',
      quote: 'Donating blood through BloodConnect has been incredibly rewarding. Knowing that my donation could save up to three lives motivates me to continue giving regularly.',
      rating: 5
    },
    {
      id: 3,
      name: 'Dr. Sarah Chen',
      role: 'Emergency Physician',
      image: 'photo-1559839734-2b71ea197ec2',
      quote: 'BloodConnect has revolutionized how we handle blood shortages. Their platform helps us find donors quickly, which is critical in emergency situations.',
      rating: 5
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Stories of Hope</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from people whose lives have been touched by blood donation.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <img
                  src={`https://images.unsplash.com/${testimonial.image}?w=100&h=100&fit=crop&auto=format`}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=Photo'; }}
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">"{testimonial.quote}"</p>
              <div className="flex text-yellow-500">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Icon key={i} name="Star" className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-16 bg-red-600">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Save Lives?
        </h2>
        <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
          Join thousands of donors and recipients making a difference every day. Your blood donation could be someone's second chance at life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/dashboard"
            className="px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 font-semibold"
          >
            Become a Donor
          </Link>
          <Link
            to="/dashboard"
            className="px-8 py-4 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-all duration-300 hover:scale-105 font-semibold"
          >
            Request Blood
          </Link>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Statistics />
        <FeaturedRequests />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;