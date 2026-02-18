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

const RequestForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    bloodType: '',
    units: 1,
    urgency: 'medium',
    hospital: '',
    location: '',
    contactName: '',
    contactPhone: '',
    notes: '',
    neededBy: ''
  });

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      patientName: '',
      bloodType: '',
      units: 1,
      urgency: 'medium',
      hospital: '',
      location: '',
      contactName: '',
      contactPhone: '',
      notes: '',
      neededBy: ''
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Icon name="PlusCircle" className="w-6 h-6 text-red-600" />
        Submit Blood Request
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Patient Name *</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Blood Type *</label>
            <select
              name="bloodType"
              value={formData.bloodType}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            >
              <option value="">Select Blood Type</option>
              {bloodTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Units Required *</label>
            <input
              type="number"
              name="units"
              value={formData.units}
              onChange={handleInputChange}
              min="1"
              max="10"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level *</label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            >
              <option value="low">Low - Within 2 weeks</option>
              <option value="medium">Medium - Within 1 week</option>
              <option value="high">High - Within 48 hours</option>
              <option value="critical">Critical - Within 24 hours</option>
            </select>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Hospital/Facility *</label>
          <input
            type="text"
            name="hospital"
            value={formData.hospital}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="City, State or Address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Name *</label>
            <input
              type="text"
              name="contactName"
              value={formData.contactName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Phone *</label>
            <input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Needed By *</label>
          <input
            type="datetime-local"
            name="neededBy"
            value={formData.neededBy}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            rows="3"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Any additional information about the request..."
          />
        </div>
        
        <button
          type="submit"
          className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
        >
          Submit Blood Request
        </button>
      </form>
    </div>
  );
};

const RequestCard = ({ request, onStatusUpdate }) => {
  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'fulfilled': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getUrgencyColor(request.urgency)}`}>
            {request.urgency.toUpperCase()}
          </span>
          <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
            {request.bloodType}
          </span>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
          {request.status.replace('-', ' ').toUpperCase()}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-2">{request.patientName}</h3>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="Building" className="w-4 h-4" />
          <span className="text-sm">{request.hospital}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="MapPin" className="w-4 h-4" />
          <span className="text-sm">{request.location}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="Clock" className="w-4 h-4" />
          <span className="text-sm">Needed by: {new Date(request.neededBy).toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Icon name="Heart" className="w-4 h-4" />
          <span className="text-sm">{request.units} units required</span>
        </div>
      </div>
      
      {request.notes && (
        <div className="bg-gray-50 p-3 rounded-lg mb-4">
          <p className="text-sm text-gray-700">{request.notes}</p>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          <p>Contact: {request.contactName}</p>
          <p>{request.contactPhone}</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => onStatusUpdate(request.id, 'in-progress')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            Respond
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

const EmergencyAlert = ({ alert }) => {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-6 mb-8 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
          <Icon name="AlertTriangle" className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-1">🚨 EMERGENCY BLOOD REQUEST</h3>
          <p className="text-red-100">{alert.patientName} needs {alert.bloodType} blood immediately at {alert.hospital}</p>
        </div>
        <button className="px-6 py-3 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
          Respond Now
        </button>
      </div>
    </div>
  );
};

const BloodRequests = () => {
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterUrgency, setFilterUrgency] = useState('all');
  const [requests, setRequests] = useState([
    {
      id: 1,
      patientName: 'Sarah Johnson',
      bloodType: 'O-',
      units: 3,
      urgency: 'critical',
      status: 'pending',
      hospital: 'City General Hospital',
      location: 'New York, NY',
      contactName: 'Dr. Michael Chen',
      contactPhone: '(555) 123-4567',
      neededBy: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Emergency surgery scheduled for tomorrow morning. Patient has rare blood type.',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 2,
      patientName: 'James Wilson',
      bloodType: 'A+',
      units: 2,
      urgency: 'high',
      status: 'in-progress',
      hospital: 'St. Mary Medical Center',
      location: 'Los Angeles, CA',
      contactName: 'Nurse Emily Davis',
      contactPhone: '(555) 987-6543',
      neededBy: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      notes: 'Cancer patient undergoing chemotherapy. Requires regular transfusions.',
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 3,
      patientName: 'Maria Rodriguez',
      bloodType: 'B-',
      units: 1,
      urgency: 'medium',
      status: 'pending',
      hospital: 'Regional Medical Center',
      location: 'Chicago, IL',
      contactName: 'Dr. Sarah Thompson',
      contactPhone: '(555) 456-7890',
      neededBy: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Routine transfusion for anemia treatment.',
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 4,
      patientName: 'David Kim',
      bloodType: 'AB+',
      units: 4,
      urgency: 'critical',
      status: 'fulfilled',
      hospital: 'University Hospital',
      location: 'Houston, TX',
      contactName: 'Dr. Robert Lee',
      contactPhone: '(555) 321-0987',
      neededBy: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
      notes: 'Major trauma surgery. Multiple units needed.',
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    }
  ]);

  const handleSubmitRequest = async (formData) => {
    // TODO: connect API endpoint /api/requests/create
    const newRequest = {
      id: Date.now(),
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setRequests(prev => [newRequest, ...prev]);
    setShowForm(false);
    alert('Blood request submitted successfully!');
  };

  const handleStatusUpdate = (requestId, newStatus) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: newStatus } : req
    ));
  };

  const filteredRequests = requests.filter(request => {
    if (filterStatus !== 'all' && request.status !== filterStatus) return false;
    if (filterUrgency !== 'all' && request.urgency !== filterUrgency) return false;
    return true;
  });

  const emergencyRequests = requests.filter(r => r.urgency === 'critical' && r.status === 'pending');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Blood Requests</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              View and respond to urgent blood requests from patients and hospitals.
            </p>
          </div>

          {emergencyRequests.length > 0 && (
            <EmergencyAlert alert={emergencyRequests[0]} />
          )}

          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Submit New Request</h2>
              <button
                onClick={() => setShowForm(!showForm)}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <Icon name={showForm ? "X" : "Plus"} className="w-5 h-5" />
                {showForm ? 'Cancel' : 'New Request'}
              </button>
            </div>
            
            {showForm && <RequestForm onSubmit={handleSubmitRequest} />}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Active Requests</h2>
              
              <div className="flex gap-4">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="fulfilled">Fulfilled</option>
                </select>
                
                <select
                  value={filterUrgency}
                  onChange={(e) => setFilterUrgency(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="all">All Urgency</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>
            
            <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRequests.map(request => (
                <RequestCard 
                  key={request.id} 
                  request={request} 
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
            
            {filteredRequests.length === 0 && (
              <div className="text-center py-12">
                <Icon name="Inbox" className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No requests match your current filters.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BloodRequests;