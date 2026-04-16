'use client';

import { useState, useEffect } from 'react';
import './home.css';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
}

interface Announcement {
  id: number;
  title: string;
  content: string;
  type: string;
}

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // In a real app, you'd fetch from your API
        // For now, we'll use placeholder data
        setEvents([
          {
            id: 1,
            title: 'FOCOSA Tech Summit 2026',
            description: 'Annual tech summit for computing students.',
            date: '2026-03-15',
            location: 'Faculty Auditorium',
          },
          {
            id: 2,
            title: 'Hackathon: Build for Impact',
            description: '48-hour hackathon competition.',
            date: '2026-04-05',
            location: 'CS Lab Complex',
          },
        ]);

        setAnnouncements([
          {
            id: 1,
            title: 'Registration for 2025/2026 Session Now Open',
            content: 'Registration is now open for all students.',
            type: 'Important',
          },
          {
            id: 2,
            title: 'Faculty Week Celebration Kicks Off March 1st',
            content: 'Join us for Faculty Week 2026!',
            type: 'Event',
          },
        ]);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="site-wrapper">
      <header className="site-header">
        <div className="container">
          <div className="header-inner">
            <div className="logo">
              <span className="logo-icon">F</span>
              <span>FOCOSA</span>
            </div>
            <nav className="desktop-nav">
              <a href="#" className="nav-link active">
                Home
              </a>
              <a href="#" className="nav-link">
                Resources
              </a>
              <a href="#" className="nav-link">
                Events
              </a>
              <a href="#" className="nav-link">
                Marketplace
              </a>
            </nav>
            <div className="header-actions">
              <a href="/login" className="btn btn-outline">
                Login
              </a>
              <a href="/register" className="btn btn-primary">
                Register
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">Welcome to FOCOSA</h1>
              <p className="hero-subtitle">
                Faculty of Computing Students Association — Connect, Learn, and Grow Together
              </p>
              <div className="hero-buttons">
                <a href="/register" className="btn btn-primary">
                  Get Started
                </a>
                <a href="#" className="btn btn-outline">
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Announcements Section */}
        <section className="section">
          <div className="container">
            <h2 className="section-title">Latest Announcements</h2>
            <p className="section-sub">Stay updated with important news and updates</p>

            {loading ? (
              <p>Loading announcements...</p>
            ) : (
              <div className="announcements-grid">
                {announcements.map((ann) => (
                  <div key={ann.id} className="announcement-card card">
                    <div className="announcement-badge">{ann.type}</div>
                    <h3>{ann.title}</h3>
                    <p>{ann.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Events Section */}
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">Upcoming Events</h2>
            <p className="section-sub">Mark your calendars for these exciting events</p>

            {loading ? (
              <p>Loading events...</p>
            ) : (
              <div className="events-grid">
                {events.map((event) => (
                  <div key={event.id} className="event-card card">
                    <div className="event-date">📅 {new Date(event.date).toLocaleDateString()}</div>
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                    <div className="event-location">📍 {event.location}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section className="section">
          <div className="container">
            <h2 className="section-title">What We Offer</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📚</div>
                <h3>Resources</h3>
                <p>Access lecture notes, past questions, and study materials</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎉</div>
                <h3>Events</h3>
                <p>Attend seminars, workshops, and networking sessions</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🛒</div>
                <h3>Marketplace</h3>
                <p>Buy and sell items within the student community</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-inner">
            <div className="footer-grid">
              <div>
                <div className="logo" style={{ color: 'hsl(60, 50%, 95%)' }}>
                  <span className="logo-icon">F</span>
                  <span>FOCOSA</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '12px' }}>
                  Empowering computing students through community and collaboration
                </p>
              </div>
              <div>
                <p className="footer-col-title">Quick Links</p>
                <div className="footer-links">
                  <a href="#">Home</a>
                  <a href="#">Resources</a>
                  <a href="#">Events</a>
                </div>
              </div>
              <div>
                <p className="footer-col-title">Contact</p>
                <div className="footer-links">
                  <a href="mailto:info@focosa.edu.ng">info@focosa.edu.ng</a>
                  <a href="#">Join Us</a>
                  <a href="#">Support</a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 FOCOSA. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
