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

const SearchFilters = ({ filters, setFilters }) => {
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const distances = [5, 10, 25, 50, 100];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Icon name="Filter" className="w-6 h-6 text-red-600" />
        Search Filters
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Blood Type</label>
          <select
            value={filters.bloodType}
            onChange={(e) => setFilters(prev => ({ ...prev, bloodType: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">All Blood Types</option>
            {bloodTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            type="text"
            value={filters.location}
            onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Enter city or ZIP"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Distance (miles)</label>
          <select
            value={filters.distance}
            onChange={(e) => setFilters(prev => ({ ...prev, distance: parseInt(e.target.value) }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            {distances.map(dist => (
              <option key={dist} value={dist}>Within {dist} miles</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
          <select
            value={filters.availability}
            onChange={(e) => setFilters(prev => ({ ...prev, availability: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">Any Time</option>
            <option value="weekdays">Weekdays</option>
            <option value="weekends">Weekends</option>
            <option value="emergency">Emergency Only</option>
          </select>
        </div>
      </div>
      
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setFilters({ bloodType: '', location: '', distance: 25, availability: '' })}
          className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Clear Filters
        </button>
        <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
          Search Donors
        </button>
      </div>
    </div>
  );
};

const CompatibilityChart = () => {
  const [selectedType, setSelectedType] = useState('');
  
  const compatibility = {
    'A+': { canReceive: ['A+', 'A-', 'O+', 'O-'], canDonate: ['A+', 'AB+'] },
    'A-': { canReceive: ['A-', 'O-'], canDonate: ['A+', 'A-', 'AB+', 'AB-'] },
    'B+': { canReceive: ['B+', 'B-', 'O+', 'O-'], canDonate: ['B+', 'AB+'] },
    'B-': { canReceive: ['B-', 'O-'], canDonate: ['B+', 'B-', 'AB+', 'AB-'] },
    'AB+': { canReceive: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], canDonate: ['AB+'] },
    'AB-': { canReceive: ['A-', 'B-', 'AB-', 'O-'], canDonate: ['AB+', 'AB-'] },
    'O+': { canReceive: ['O+', 'O-'], canDonate: ['A+', 'B+', 'AB+', 'O+'] },
    'O-': { canReceive: ['O-'], canDonate: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Icon name="Heart" className="w-5 h-5 text-red-600" />
        Blood Compatibility Guide
      </h3>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Blood Type</label>
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
        >
          <option value="">Choose a blood type</option>
          {Object.keys(compatibility).map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {selectedType && (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-green-700 mb-2">Can Receive From:</h4>
            <div className="flex flex-wrap gap-2">
              {compatibility[selectedType].canReceive.map(type => (
                <span key={type} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  {type}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-blue-700 mb-2">Can Donate To:</h4>
            <div className="flex flex-wrap gap-2">
              {compatibility[selectedType].canDonate.map(type => (
                <span key={type} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DonorCard = ({ donor }) => {
  const getAvailabilityColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Weekdays Only': return 'bg-yellow-100 text-yellow-800';
      case 'Emergency Only': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={`https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&auto=format`}
            alt={donor.name}
            className="w-12 h-12 rounded-full object-cover"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/60x60/1a1a2e/eaeaea?text=Photo'; }}
          />
          <div>
            <h3 className="font-semibold text-gray-900">{donor.name}</h3>
            <p className="text-sm text-gray-600">{donor.distance} miles away</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
          {donor.bloodType}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="MapPin" className="w-4 h-4" />
          <span className="text-sm">{donor.location}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="Clock" className="w-4 h-4" />
          <span className="text-sm">{donor.lastDonation}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(donor.availability)}`}>
            {donor.availability}
          </span>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
          Contact
        </button>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
          <Icon name="Phone" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const MapView = ({ donors, center }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Icon name="MapPin" className="w-5 h-5 text-red-600" />
        Donor Locations
      </h3>
      
      <div className="relative h-96 bg-gray-100 rounded-xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&h=400&fit=crop&auto=format"
          alt="Map background"
          className="w-full h-full object-cover opacity-50"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1a1a2e/eaeaea?text=Map'; }}
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Icon name="MapPin" className="w-16 h-16 text-red-600 mx-auto mb-4" />
            <p className="text-gray-600 font-medium">Interactive Map View</p>
            <p className="text-sm text-gray-500 mt-2">Donor locations will appear here</p>
          </div>
        </div>
        
        {donors.slice(0, 3).map((donor, index) => (
          <div
            key={donor.id}
            className="absolute bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-lg"
            style={{
              top: `${20 + index * 30}%`,
              left: `${30 + index * 20}%`
            }}
          >
            {index + 1}
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>Showing {donors.length} donors within selected area</p>
      </div>
    </div>
  );
};

const FindDonors = () => {
  const [viewMode, setViewMode] = useState('list');
  const [filters, setFilters] = useState({
    bloodType: '',
    location: '',
    distance: 25,
    availability: ''
  });

  const [donors, setDonors] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      bloodType: 'O-',
      location: 'Downtown Medical Center, New York, NY',
      distance: 2.5,
      availability: 'Available',
      lastDonation: 'Last donation: 45 days ago',
      image: 'photo-1438761681033-6461ffad8d80'
    },
    {
      id: 2,
      name: 'Michael Chen',
      bloodType: 'A+',
      location: 'St. Mary Hospital, Los Angeles, CA',
      distance: 5.2,
      availability: 'Weekdays Only',
      lastDonation: 'Last donation: 30 days ago',
      image: 'photo-1472099645785-5658abf4ff4e'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      bloodType: 'B-',
      location: 'Regional Medical Center, Chicago, IL',
      distance: 8.7,
      availability: 'Emergency Only',
      lastDonation: 'Last donation: 60 days ago',
      image: 'photo-1584464491033-06628f3a6b7b'
    },
    {
      id: 4,
      name: 'David Thompson',
      bloodType: 'AB+',
      location: 'City General Hospital, Houston, TX',
      distance: 12.3,
      availability: 'Available',
      lastDonation: 'Last donation: 20 days ago',
      image: 'photo-1500648767791-00dcc994a43e'
    },
    {
      id: 5,
      name: 'Jennifer Martinez',
      bloodType: 'O+',
      location: 'University Medical Center, Phoenix, AZ',
      distance: 15.8,
      availability: 'Weekdays Only',
      lastDonation: 'Last donation: 55 days ago',
      image: 'photo-1551836022-deb4988cc6c0'
    },
    {
      id: 6,
      name: 'Robert Kim',
      bloodType: 'A-',
      location: 'Community Hospital, Philadelphia, PA',
      distance: 18.2,
      availability: 'Available',
      lastDonation: 'Last donation: 40 days ago',
      image: 'photo-1507003211169-0a1dd7228f2d'
    }
  ]);

  useEffect(() => {
    // TODO: connect API endpoint /api/donors/search
    console.log('Searching donors with filters:', filters);
  }, [filters]);

  const filteredDonors = donors.filter(donor => {
    if (filters.bloodType && donor.bloodType !== filters.bloodType) return false;
    if (filters.availability && donor.availability !== filters.availability) return false;
    if (donor.distance > filters.distance) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Find Blood Donors</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Search our database of registered donors by blood type, location, and availability.
            </p>
          </div>

          <SearchFilters filters={filters} setFilters={setFilters} />

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredDonors.length} Donors Found
              </h2>
              <p className="text-gray-600">Matching your search criteria</p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-red-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Icon name="List" className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'map' 
                    ? 'bg-red-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Icon name="Map" className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {viewMode === 'list' ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredDonors.map(donor => (
                    <DonorCard key={donor.id} donor={donor} />
                  ))}
                </div>
              ) : (
                <MapView donors={filteredDonors} center={{ lat: 40.7128, lng: -74.0060 }} />
              )}
            </div>
            
            <div className="lg:col-span-1">
              <div className="space-y-6">
                <CompatibilityChart />
                
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Donors</span>
                      <span className="font-semibold text-gray-900">{donors.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Available Now</span>
                      <span className="font-semibold text-green-600">
                        {donors.filter(d => d.availability === 'Available').length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Emergency Ready</span>
                      <span className="font-semibold text-red-600">
                        {donors.filter(d => d.availability === 'Emergency Only').length}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-3">Need Help?</h3>
                  <p className="text-red-100 mb-4">
                    Can't find a matching donor? Contact our emergency hotline.
                  </p>
                  <button className="w-full bg-white text-red-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
                    Emergency Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FindDonors;