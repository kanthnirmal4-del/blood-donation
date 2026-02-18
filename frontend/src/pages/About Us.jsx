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

const MissionSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            To save lives by connecting blood donors with those in need through a seamless, 
            technology-driven platform that ensures no one ever faces a blood shortage alone.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Heart" className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Save Lives</h3>
              <p className="text-gray-600">Every connection we make has the potential to save up to three lives.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Build Community</h3>
              <p className="text-gray-600">Creating a network of heroes who support each other in times of need.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Zap" className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Act Fast</h3>
              <p className="text-gray-600">Rapid response to blood shortages through real-time matching.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const VisionSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                A world where no one dies due to lack of blood. We envision a future where blood 
                donation is a seamless part of community life, and every person in need receives 
                the life-saving blood they require.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-gray-700">Universal access to safe blood supplies</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-gray-700">Zero deaths from blood shortages</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-gray-700">Strong donor communities worldwide</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&auto=format"
                alt="Medical team working together"
                className="rounded-2xl shadow-xl"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Vision'; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TeamSection = () => {
  const [hoveredMember, setHoveredMember] = useState(null);
  
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      image: 'photo-1559839734-2b71ea197ec2',
      bio: '15+ years in transfusion medicine, leading our medical advisory board.',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Michael Chen',
      role: 'Founder & CEO',
      image: 'photo-1507003211169-0a1dd7228f2d',
      bio: 'Tech entrepreneur passionate about using technology to save lives.',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Partnerships',
      image: 'photo-1584464491033-06628f3a6b7b',
      bio: 'Building relationships with hospitals and blood banks nationwide.',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'David Thompson',
      role: 'Technical Lead',
      image: 'photo-1472099645785-5658abf4ff4e',
      bio: 'Full-stack developer ensuring our platform runs smoothly 24/7.',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Jennifer Martinez',
      role: 'Community Manager',
      image: 'photo-1551836022-deb4988cc6c0',
      bio: 'Engaging with donors and creating educational content.',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Robert Kim',
      role: 'Data Analyst',
      image: 'photo-1500648767791-00dcc994a43e',
      bio: 'Analyzing donation patterns to optimize blood supply distribution.',
      linkedin: '#',
      twitter: '#'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Meet Our Team</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The dedicated professionals working tirelessly to connect donors with those in need.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="text-center group cursor-pointer"
              onMouseEnter={() => setHoveredMember(index)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              <div className="relative mb-4">
                <img
                  src={`https://images.unsplash.com/${member.image}?w=200&h=200&fit=crop&auto=format`}
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x200/1a1a2e/eaeaea?text=Photo'; }}
                />
                {hoveredMember === index && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center transition-opacity">
                    <div className="flex gap-2">
                      <a href={member.linkedin} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                        <Icon name="Linkedin" className="w-4 h-4 text-blue-600" />
                      </a>
                      <a href={member.twitter} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                        <Icon name="Twitter" className="w-4 h-4 text-blue-400" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-red-600 font-medium mb-2">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ImpactSection = () => {
  const [animatedStats, setAnimatedStats] = useState({
    donors: 0,
    donations: 0,
    lives: 0,
    hospitals: 0
  });

  useState(() => {
    const targetStats = {
      donors: 15420,
      donations: 28340,
      lives: 85020,
      hospitals: 450
    };

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedStats({
        donors: Math.floor(targetStats.donors * progress),
        donations: Math.floor(targetStats.donations * progress),
        lives: Math.floor(targetStats.lives * progress),
        hospitals: Math.floor(targetStats.hospitals * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  const stories = [
    {
      title: "Emily's Second Chance",
      content: "After a car accident, Emily needed 8 units of blood. Thanks to our donors, she's now a mother of two.",
      image: 'photo-1551836022-deb4988cc6c0'
    },
    {
      title: "Little Marcus's Battle",
      content: "Born with a rare blood disorder, Marcus has received over 200 donations in his 5 years of life.",
      image: 'photo-1507003211169-0a1dd7228f2d'
    },
    {
      title: "Community Comes Together",
      content: "When wildfires struck, 500+ donors responded in 48 hours to help victims.",
      image: 'photo-1522071820081-009f0129c71c'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Impact</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Numbers that reflect the lives we've touched and the communities we've strengthened.
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">{animatedStats.donors.toLocaleString()}</div>
            <div className="text-gray-600">Active Donors</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{animatedStats.donations.toLocaleString()}</div>
            <div className="text-gray-600">Blood Donations</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">{animatedStats.lives.toLocaleString()}</div>
            <div className="text-gray-600">Lives Saved</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-yellow-600 mb-2">{animatedStats.hospitals.toLocaleString()}</div>
            <div className="text-gray-600">Partner Hospitals</div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={`https://images.unsplash.com/${story.image}?w=400&h=250&fit=crop&auto=format`}
                alt={story.title}
                className="w-full h-48 object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x250/1a1a2e/eaeaea?text=Story'; }}
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{story.title}</h3>
                <p className="text-gray-600">{story.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PartnersSection = () => {
  const partners = [
    { name: 'City General Hospital', type: 'Hospital Partner', logo: 'photo-1552664730-d307ca884978' },
    { name: 'Regional Blood Center', type: 'Blood Bank Partner', logo: 'photo-1517248135467-4c7edcad34c4' },
    { name: 'University Medical Center', type: 'Research Partner', logo: 'photo-1414235077428-338989a2e8c0' },
    { name: 'Community Health Network', type: 'Healthcare Partner', logo: 'photo-1495474472287-4d71bcdd2085' },
    { name: 'Red Cross Chapter', type: 'Emergency Partner', logo: 'photo-1501339847302-ac426a4a7cbb' },
    { name: 'Medical Research Institute', type: 'Research Partner', logo: 'photo-1513364776144-60967b0f800f' }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Partners</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Working together with leading healthcare institutions to save lives.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <img
                  src={`https://images.unsplash.com/${partner.logo}?w=80&h=80&fit=crop&auto=format`}
                  alt={partner.name}
                  className="w-12 h-12 object-cover rounded-full"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/80x80/1a1a2e/eaeaea?text=Logo'; }}
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{partner.name}</h3>
              <p className="text-red-600 text-sm font-medium">{partner.type}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        <section className="relative py-20 bg-gradient-to-br from-red-600 to-red-700 text-white">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=800&fit=crop&auto=format"
              alt="Medical team"
              className="w-full h-full object-cover opacity-20"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x800/1a1a2e/eaeaea?text=Hero'; }}
            />
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">About BloodConnect</h1>
              <p className="text-xl md:text-2xl text-red-100 leading-relaxed">
                We're on a mission to eliminate blood shortages by connecting donors with those in need, 
                creating a network of heroes who save lives every day.
              </p>
            </div>
          </div>
        </section>

        <MissionSection />
        <VisionSection />
        <TeamSection />
        <ImpactSection />
        <PartnersSection />
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;