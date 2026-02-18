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

const ProfileOverview = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    setIsEditing(false);
    // TODO: connect API endpoint /api/users/profile
    console.log('Saving profile:', editedUser);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Profile Overview</h2>
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          {isEditing ? 'Save' : 'Edit Profile'}
        </button>
      </div>
      
      <div className="flex items-center gap-6 mb-6">
        <img
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format"
          alt="Profile"
          className="w-20 h-20 rounded-full object-cover"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=Photo'; }}
        />
        <div>
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editedUser.name}
                onChange={(e) => setEditedUser({...editedUser, name: e.target.value})}
                className="text-xl font-semibold px-3 py-1 border border-gray-300 rounded"
              />
              <input
                type="email"
                value={editedUser.email}
                onChange={(e) => setEditedUser({...editedUser, email: e.target.value})}
                className="text-gray-600 px-3 py-1 border border-gray-300 rounded"
              />
            </div>
          ) : (
            <>
              <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
              <p className="text-gray-600">{user.email}</p>
            </>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-red-50 rounded-lg">
          <div className="text-2xl font-bold text-red-600">{user.totalDonations}</div>
          <div className="text-sm text-gray-600">Total Donations</div>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{user.livesSaved}</div>
          <div className="text-sm text-gray-600">Lives Saved</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{user.points}</div>
          <div className="text-sm text-gray-600">Reward Points</div>
        </div>
        <div className="text-center p-4 bg-yellow-50 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">{user.level}</div>
          <div className="text-sm text-gray-600">Donor Level</div>
        </div>
      </div>
    </div>
  );
};

const DonationHistory = ({ donations }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Donation History</h2>
      
      <div className="space-y-4">
        {donations.map((donation, index) => (
          <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Icon name="Heart" className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{donation.location}</h4>
              <p className="text-sm text-gray-600">{donation.date} • {donation.bloodType} • {donation.units} unit{donation.units > 1 ? 's' : ''}</p>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-green-600">{donation.status}</div>
              <div className="text-xs text-gray-500">{donation.points} pts</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const UpcomingAppointments = ({ appointments }) => {
  const [reminders, setReminders] = useState({});

  const toggleReminder = (id) => {
    setReminders(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Appointments</h2>
      
      <div className="space-y-4">
        {appointments.map((appointment, index) => (
          <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Icon name="Calendar" className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{appointment.location}</h4>
              <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
              <p className="text-xs text-gray-500">{appointment.type}</p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => toggleReminder(appointment.id)}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  reminders[appointment.id] 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {reminders[appointment.id] ? 'Reminder On' : 'Set Reminder'}
              </button>
              <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                Reschedule
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BadgesRewards = ({ badges }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Badges & Rewards</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {badges.map((badge, index) => (
          <div 
            key={index} 
            className={`p-4 rounded-lg text-center transition-all ${
              badge.earned 
                ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
              <Icon name={badge.icon} className="w-8 h-8" />
            </div>
            <h4 className="font-semibold text-sm">{badge.name}</h4>
            <p className="text-xs mt-1">{badge.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Settings = ({ settings, setSettings }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    setSettings(localSettings);
    alert('Settings saved successfully!');
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Notification Preferences</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={localSettings.emailNotifications}
                onChange={(e) => setLocalSettings({...localSettings, emailNotifications: e.target.checked})}
                className="w-4 h-4 text-red-600"
              />
              <span className="text-gray-700">Email notifications</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={localSettings.smsNotifications}
                onChange={(e) => setLocalSettings({...localSettings, smsNotifications: e.target.checked})}
                className="w-4 h-4 text-red-600"
              />
              <span className="text-gray-700">SMS notifications</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={localSettings.pushNotifications}
                onChange={(e) => setLocalSettings({...localSettings, pushNotifications: e.target.checked})}
                className="w-4 h-4 text-red-600"
              />
              <span className="text-gray-700">Push notifications</span>
            </label>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Privacy Settings</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={localSettings.profileVisibility}
                onChange={(e) => setLocalSettings({...localSettings, profileVisibility: e.target.checked})}
                className="w-4 h-4 text-red-600"
              />
              <span className="text-gray-700">Make profile visible to other donors</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={localSettings.shareDonationHistory}
                onChange={(e) => setLocalSettings({...localSettings, shareDonationHistory: e.target.checked})}
                className="w-4 h-4 text-red-600"
              />
              <span className="text-gray-700">Share donation history</span>
            </label>
          </div>
        </div>
        
        <button
          onClick={handleSave}
          className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};

const UserDashboard = () => {
  const [user, setUser] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format',
    totalDonations: 12,
    livesSaved: 36,
    points: 2400,
    level: 'Gold',
    bloodType: 'O-',
    memberSince: '2022'
  });

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: false,
    profileVisibility: true,
    shareDonationHistory: false
  });

  const [donations] = useState([
    {
      id: 1,
      date: 'March 15, 2024',
      location: 'City General Hospital',
      bloodType: 'O-',
      units: 1,
      status: 'Completed',
      points: 200
    },
    {
      id: 2,
      date: 'January 20, 2024',
      location: 'Regional Blood Center',
      bloodType: 'O-',
      units: 1,
      status: 'Completed',
      points: 200
    },
    {
      id: 3,
      date: 'November 8, 2023',
      location: 'University Medical Center',
      bloodType: 'O-',
      units: 2,
      status: 'Completed',
      points: 400
    }
  ]);

  const [appointments] = useState([
    {
      id: 1,
      location: 'Downtown Blood Bank',
      date: 'May 20, 2024',
      time: '2:00 PM',
      type: 'Whole Blood Donation'
    },
    {
      id: 2,
      location: 'Mobile Blood Drive - Central Park',
      date: 'July 15, 2024',
      time: '10:00 AM',
      type: 'Platelet Donation'
    }
  ]);

  const [badges] = useState([
    {
      id: 1,
      name: 'First Donation',
      description: 'Completed your first donation',
      icon: 'Award',
      earned: true
    },
    {
      id: 2,
      name: 'Regular Donor',
      description: '5 donations completed',
      icon: 'Heart',
      earned: true
    },
    {
      id: 3,
      name: 'Life Saver',
      description: 'Saved 10+ lives',
      icon: 'LifeBuoy',
      earned: true
    },
    {
      id: 4,
      name: 'Gold Donor',
      description: 'Reached Gold level',
      icon: 'Crown',
      earned: true
    },
    {
      id: 5,
      name: 'Platinum Donor',
      description: 'Reached Platinum level',
      icon: 'Star',
      earned: false
    },
    {
      id: 6,
      name: 'Hero Donor',
      description: '25 donations completed',
      icon: 'Trophy',
      earned: false
    }
  ]);

  useEffect(() => {
    // TODO: connect API endpoint /api/users/profile
    // TODO: connect API endpoint /api/donations/history
    console.log('Loading user profile and donation history...');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Welcome back, {user.name.split(' ')[0]}!</h1>
            <p className="text-xl text-gray-600">Track your donations and manage your profile</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <ProfileOverview user={user} />
              <DonationHistory donations={donations} />
              <UpcomingAppointments appointments={appointments} />
            </div>
            
            <div className="space-y-8">
              <BadgesRewards badges={badges} />
              <Settings settings={settings} setSettings={setSettings} />
              
              <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Quick Actions</h3>
                <div className="space-y-3">
                  <Link 
                    to="/find-donors"
                    className="block w-full bg-white text-red-600 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-center"
                  >
                    Find Donors
                  </Link>
                  <Link 
                    to="/blood-requests"
                    className="block w-full bg-white/20 text-white px-4 py-3 rounded-lg hover:bg-white/30 transition-colors font-semibold text-center"
                  >
                    View Requests
                  </Link>
                  <Link 
                    to="/blood-banks"
                    className="block w-full bg-white/20 text-white px-4 py-3 rounded-lg hover:bg-white/30 transition-colors font-semibold text-center"
                  >
                    Find Blood Banks
                  </Link>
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

export default UserDashboard;