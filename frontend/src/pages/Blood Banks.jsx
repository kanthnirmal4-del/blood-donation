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

const BloodBankCard = ({ bank, onSelect }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-green-100 text-green-800';
      case 'Limited': return 'bg-yellow-100 text-yellow-800';
      case 'Closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
      onClick={() => onSelect(bank)}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{bank.name}</h3>
          <p className="text-gray-600 text-sm">{bank.type}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(bank.status)}`}>
          {bank.status}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="MapPin" className="w-4 h-4" />
          <span className="text-sm">{bank.address}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="Phone" className="w-4 h-4" />
          <span className="text-sm">{bank.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="Clock" className="w-4 h-4" />
          <span className="text-sm">{bank.hours}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          <p>{bank.distance} miles away</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
            View Inventory
          </button>
        </div>
      </div>
    </div>
  );
};

const InventoryPanel = ({ inventory }) => {
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  
  const getStockLevel = (units) => {
    if (units >= 50) return { level: 'High', color: 'bg-green-500' };
    if (units >= 20) return { level: 'Medium', color: 'bg-yellow-500' };
    return { level: 'Low', color: 'bg-red-500' };
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Icon name="Package" className="w-5 h-5 text-red-600" />
        Blood Inventory
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {bloodTypes.map(type => {
          const units = inventory[type] || 0;
          const stock = getStockLevel(units);
          
          return (
            <div key={type} className="text-center">
              <div className="relative mb-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-700">{type}</span>
                </div>
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full ${stock.color}`}></div>
              </div>
              <div className="text-sm">
                <p className="font-semibold text-gray-900">{units} units</p>
                <p className="text-gray-600">{stock.level}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
          <span>High Stock (50+ units)</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
          <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
          <span>Medium Stock (20-49 units)</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
          <span>Low Stock (&lt;20 units)</span>
        </div>
      </div>
    </div>
  );
};

const MapView = ({ banks, selectedBank }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Icon name="MapPin" className="w-5 h-5 text-red-600" />
        Blood Bank Locations
      </h3>
      
      <div className="relative h-96 bg-gray-100 rounded-xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&h=400&fit=crop&auto=format"
          alt="Map background"
          className="w-full h-full object-cover opacity-50"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1a1a2e/eaeaea?text=Map'; }}
        />
        
        <div className="absolute inset-0">
          {banks.map((bank, index) => (
            <div
              key={bank.id}
              className={`absolute w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold cursor-pointer transition-all hover:scale-110 ${
                selectedBank?.id === bank.id ? 'bg-red-600 ring-4 ring-red-200' : 'bg-red-500'
              }`}
              style={{
                top: `${20 + (index * 25) % 60}%`,
                left: `${15 + (index * 30) % 70}%`
              }}
            >
              {index + 1}
            </div>
          ))}
        </div>
        
        <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
          <p className="text-sm font-semibold text-gray-900">{banks.length} Banks Found</p>
          <p className="text-xs text-gray-600">Click markers for details</p>
        </div>
      </div>
    </div>
  );
};

const BloodBanks = () => {
  const [selectedBank, setSelectedBank] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDistance, setFilterDistance] = useState(50);
  const [banks, setBanks] = useState([
    {
      id: 1,
      name: 'City General Hospital Blood Bank',
      type: 'Hospital Blood Bank',
      address: '123 Main St, New York, NY 10001',
      phone: '(555) 123-4567',
      hours: '24/7',
      status: 'Open',
      distance: 2.3,
      inventory: {
        'A+': 45, 'A-': 23, 'B+': 67, 'B-': 12, 'AB+': 34, 'AB-': 8, 'O+': 89, 'O-': 15
      }
    },
    {
      id: 2,
      name: 'Regional Blood Center',
      type: 'Independent Blood Bank',
      address: '456 Oak Ave, Los Angeles, CA 90001',
      phone: '(555) 987-6543',
      hours: 'Mon-Fri 8AM-6PM',
      status: 'Open',
      distance: 5.7,
      inventory: {
        'A+': 23, 'A-': 45, 'B+': 34, 'B-': 56, 'AB+': 12, 'AB-': 34, 'O+': 67, 'O-': 23
      }
    },
    {
      id: 3,
      name: 'University Medical Center',
      type: 'Hospital Blood Bank',
      address: '789 College Blvd, Chicago, IL 60601',
      phone: '(555) 456-7890',
      hours: '24/7',
      status: 'Limited',
      distance: 8.2,
      inventory: {
        'A+': 12, 'A-': 8, 'B+': 15, 'B-': 6, 'AB+': 9, 'AB-': 3, 'O+': 18, 'O-': 7
      }
    },
    {
      id: 4,
      name: 'Community Blood Services',
      type: 'Mobile Blood Bank',
      address: '321 Park St, Houston, TX 77001',
      phone: '(555) 321-0987',
      hours: 'Tue-Thu 10AM-4PM',
      status: 'Open',
      distance: 12.5,
      inventory: {
        'A+': 67, 'A-': 34, 'B+': 45, 'B-': 23, 'AB+': 28, 'AB-': 15, 'O+': 56, 'O-': 32
      }
    },
    {
      id: 5,
      name: 'St. Mary Hospital Blood Bank',
      type: 'Hospital Blood Bank',
      address: '654 Faith Ave, Phoenix, AZ 85001',
      phone: '(555) 654-3210',
      hours: '24/7',
      status: 'Closed',
      distance: 18.9,
      inventory: {
        'A+': 0, 'A-': 0, 'B+': 0, 'B-': 0, 'AB+': 0, 'AB-': 0, 'O+': 0, 'O-': 0
      }
    },
    {
      id: 6,
      name: 'Metro Blood Center',
      type: 'Regional Blood Bank',
      address: '987 Metro Dr, Philadelphia, PA 19101',
      phone: '(555) 789-0123',
      hours: 'Mon-Sat 7AM-7PM',
      status: 'Open',
      distance: 25.3,
      inventory: {
        'A+': 78, 'A-': 45, 'B+': 52, 'B-': 29, 'AB+': 41, 'AB-': 18, 'O+': 73, 'O-': 36
      }
    }
  ]);

  const filteredBanks = banks.filter(bank => 
    bank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bank.address.toLowerCase().includes(searchTerm.toLowerCase()) &&
    bank.distance <= filterDistance
  );

  useEffect(() => {
    // TODO: connect API endpoint /api/blood-banks
    // TODO: connect API endpoint /api/blood-banks/inventory
    console.log('Loading blood banks and inventory...');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Blood Banks Directory</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find blood banks near you with real-time inventory and contact information.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Blood Banks</label>
                <div className="relative">
                  <Icon name="Search" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Name or location..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Distance</label>
                <select
                  value={filterDistance}
                  onChange={(e) => setFilterDistance(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value={5}>Within 5 miles</option>
                  <option value={10}>Within 10 miles</option>
                  <option value={25}>Within 25 miles</option>
                  <option value={50}>Within 50 miles</option>
                  <option value={100}>Within 100 miles</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <button className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  Find Banks
                </button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {filteredBanks.length} Blood Banks Found
                </h2>
                <p className="text-gray-600">Within {filterDistance} miles of your location</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {filteredBanks.map(bank => (
                  <BloodBankCard 
                    key={bank.id} 
                    bank={bank} 
                    onSelect={setSelectedBank}
                  />
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-1 space-y-6">
              {selectedBank && (
                <InventoryPanel inventory={selectedBank.inventory} />
              )}
              
              <MapView banks={filteredBanks} selectedBank={selectedBank} />
              
              <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Need Blood Urgently?</h3>
                <p className="text-red-100 mb-4">
                  Contact the nearest blood bank or check inventory availability in real-time.
                </p>
                <Link 
                  to="/blood-requests"
                  className="block w-full bg-white text-red-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-center"
                >
                  Submit Request
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BloodBanks;