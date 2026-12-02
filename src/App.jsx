
import React, { useEffect, useState } from "react";

import {
  Menu,
  X,
  ArrowRight,
  Phone,
  Calendar,
  ShieldCheck,
  Clock,
  Star,
  CheckCircle,
  MapPin,
  Mail,
  Smile,
  Heart,
  Activity,
  Award
} from "lucide-react";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Dental Services
  const services = [
    {
      icon: <Smile />,
      title: "Teeth Whitening",
      description:
        "Professional whitening treatments for a brighter, more confident smile."
    },
    {
      icon: <Heart />,
      title: "Dental Implants",
      description:
        "Advanced dental implant solutions designed for natural-looking results."
    },
    {
      icon: <Activity />,
      title: "Root Canal",
      description:
        "Gentle and comfortable root canal treatments to protect your teeth."
    },
    {
      icon: <ShieldCheck />,
      title: "General Dentistry",
      description:
        "Complete dental checkups and preventive care for healthy teeth."
    },
    {
      icon: <Award />,
      title: "Cosmetic Dentistry",
      description:
        "Enhance your smile with modern cosmetic dental treatments."
    },
    {
      icon: <CheckCircle />,
      title: "Orthodontics",
      description:
        "Modern braces and aligners for a beautifully aligned smile."
    }
  ];

  // Doctors
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Dental Surgeon",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600"
    },
    {
      name: "Dr. Michael Smith",
      role: "Cosmetic Dentist",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600"
    },
    {
      name: "Dr. Emily Carter",
      role: "Orthodontist",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Rahul Sharma",
      text:
        "Amazing experience! The staff was friendly and the treatment was very comfortable. Highly recommended.",
      rating: 5
    },
    {
      name: "Priya Verma",
      text:
        "The clinic is beautiful and the doctors are very professional. I finally feel confident about my smile.",
      rating: 5
    },
    {
      name: "Amit Kumar",
      text:
        "Excellent service and modern equipment. Everything was explained clearly before my treatment.",
      rating: 5
    }
  ];

  // WhatsApp Appointment Function
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const date = formData.get("date");
    const service = formData.get("service");

    // Clinic WhatsApp Number
    // Replace with your actual clinic number
    const clinicNumber = "8210563588";

    // Appointment Message
    const message = `
Hello DentalCare!

I would like to request an appointment.

Patient Details:

Name: ${name}
Email: ${email}
Phone: ${phone}

Appointment Details:

Date: ${date}
Service: ${service}

Please contact me to confirm my appointment.

Thank you!
    `;

    // Encode WhatsApp Message
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp URL
    const whatsappURL =
      `https://wa.me/${clinicNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

    setSubmitted(true);
  };

  return (
    <div className="website">

      {/* TOP BAR */}

      <div className="topbar">
        <div className="container topbar-content">

          <span>
            <Clock size={15} />
            Mon - Sat: 9:00 AM - 8:00 PM
          </span>

          <span>
            <Phone size={15} />
            +91 8210563588
          </span>

        </div>
      </div>

      {/* NAVBAR */}

      <nav className="navbar">
        <div className="container nav-content">

          <a href="#home" className="logo">
            <span className="logo-icon">
              <Smile />
            </span>
            Dental<span>Care.</span>
          </a>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>

            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>

            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>

            <a href="#doctors" onClick={() => setMenuOpen(false)}>
              Doctors
            </a>

            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>

            <a
              href="#appointment"
              className="nav-btn"
              onClick={() => setMenuOpen(false)}
            >
              Book Appointment
              <ArrowRight size={16} />
            </a>

          </div>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">
        <div className="container hero-grid">

          <div className="hero-content reveal">

            <span className="eyebrow">
              <span className="eyebrow-dot"></span>
              YOUR TRUSTED DENTAL PARTNER
            </span>

            <h1>
              Your Smile Is Our
              <span> Greatest Priority.</span>
            </h1>

            <p>
              Experience advanced dental care with compassionate professionals.
              We make every visit comfortable and every smile beautiful.
            </p>

            <div className="hero-buttons">

              <a href="#appointment" className="primary-btn">
                Book Appointment
                <ArrowRight size={18} />
              </a>

              <a href="#services" className="secondary-btn">
                Explore Services
              </a>

            </div>

            <div className="hero-trust">

              <div className="trust-icon">
                <ShieldCheck />
              </div>

              <div>
                <strong>Safe & Trusted Care</strong>
                <small>Professional dental treatments</small>
              </div>

            </div>

          </div>

          <div className="hero-image reveal">

            <img
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000"
              alt="Modern dental clinic"
            />

            <div className="floating-card">

              <div className="floating-icon">
                <Star fill="currentColor" />
              </div>

              <div>
                <h3>4.9/5 Rating</h3>
                <p>Patient satisfaction</p>
              </div>

            </div>

            <div className="experience-card">
              <strong>10+</strong>
              <span>Years of Experience</span>
            </div>

          </div>

        </div>
      </section>

      {/* STATS */}

      <section className="stats">
        <div className="container stats-grid">

          <div>
            <h2>10+</h2>
            <p>Years Experience</p>
          </div>

          <div>
            <h2>5K+</h2>
            <p>Happy Patients</p>
          </div>

          <div>
            <h2>15+</h2>
            <p>Expert Doctors</p>
          </div>

          <div>
            <h2>98%</h2>
            <p>Patient Satisfaction</p>
          </div>

        </div>
      </section>

      {/* ABOUT */}

      <section className="about section-padding" id="about">
        <div className="container about-grid">

          <div className="about-image reveal">

            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900"
              alt="Dental treatment room"
            />

            <div className="about-badge">
              <Award size={30} />

              <div>
                <strong>Quality Care</strong>
                <span>For Every Smile</span>
              </div>
            </div>

          </div>

          <div className="about-content reveal">

            <span className="section-tag">
              ABOUT OUR CLINIC
            </span>

            <h2>
              Creating Beautiful Smiles With
              <span> Expert Dental Care.</span>
            </h2>

            <p>
              At DentalCare, we believe that everyone deserves a healthy,
              beautiful smile. Our experienced dental team combines advanced
              technology with personalized care.
            </p>

            <div className="about-points">

              <div>
                <CheckCircle />
                Experienced Dental Specialists
              </div>

              <div>
                <CheckCircle />
                Modern Dental Technology
              </div>

              <div>
                <CheckCircle />
                Comfortable Treatment Environment
              </div>

              <div>
                <CheckCircle />
                Personalized Patient Care
              </div>

            </div>

            <a href="#doctors" className="primary-btn">
              Meet Our Doctors
              <ArrowRight size={18} />
            </a>

          </div>

        </div>
      </section>

      {/* SERVICES */}

      <section className="services section-padding" id="services">
        <div className="container">

          <div className="section-heading reveal">

            <span className="section-tag">
              OUR SERVICES
            </span>

            <h2>
              Complete Dental Care For
              <span> Every Smile</span>
            </h2>

            <p>
              Advanced dental treatments to keep your teeth healthy and beautiful.
            </p>

          </div>

          <div className="services-grid">

            {services.map((service, index) => (
              <div className="service-card reveal" key={index}>

                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#appointment">
                  Learn More
                  <ArrowRight size={16} />
                </a>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* DOCTORS */}

      <section className="doctors section-padding" id="doctors">
        <div className="container">

          <div className="section-heading reveal">

            <span className="section-tag">
              OUR SPECIALISTS
            </span>

            <h2>
              Meet Our Expert
              <span> Dental Team</span>
            </h2>

            <p>
              Experienced professionals dedicated to your healthy smile.
            </p>

          </div>

          <div className="doctors-grid">

            {doctors.map((doctor, index) => (
              <div className="doctor-card reveal" key={index}>

                <div className="doctor-image">
                  <img src={doctor.image} alt={doctor.name} />
                </div>

                <div className="doctor-info">

                  <h3>{doctor.name}</h3>

                  <p>{doctor.role}</p>

                  <div className="doctor-rating">

                    <Star fill="currentColor" size={15} />
                    <Star fill="currentColor" size={15} />
                    <Star fill="currentColor" size={15} />
                    <Star fill="currentColor" size={15} />
                    <Star fill="currentColor" size={15} />

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* APPOINTMENT SECTION */}

      <section className="appointment section-padding" id="appointment">
        <div className="container appointment-grid">

          <div className="appointment-content reveal">

            <span className="section-tag">
              BOOK AN APPOINTMENT
            </span>

            <h2>
              Let's Take Care Of Your
              <span> Beautiful Smile.</span>
            </h2>

            <p>
              Schedule your dental consultation today. Our team is ready
              to help you achieve your healthiest smile.
            </p>

            <div className="appointment-contact">

              <Phone />

              <div>
                <strong>Call Us Anytime</strong>
                <p>+91 8210563588</p>
              </div>

            </div>

          </div>

          {/* WHATSAPP APPOINTMENT FORM */}

          <form
            className="appointment-form reveal"
            onSubmit={handleSubmit}
          >

            <h3>Book Your Visit</h3>

            <p>Fill in your details and we'll contact you.</p>

            <div className="form-group">

              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />

            </div>

            <div className="form-row">

              <div className="form-group">

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  required
                />

              </div>

              <div className="form-group">

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Your phone"
                  pattern="[0-9+\-\s]{10,15}"
                  required
                />

              </div>

            </div>

            <div className="form-row">

              <div className="form-group">

                <label>Appointment Date</label>

                <input
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                />

              </div>

              <div className="form-group">

                <label>Service</label>

                <select name="service" required defaultValue="">

                  <option value="" disabled>
                    Select Service
                  </option>

                  <option value="Teeth Whitening">
                    Teeth Whitening
                  </option>

                  <option value="Dental Implants">
                    Dental Implants
                  </option>

                  <option value="Root Canal">
                    Root Canal
                  </option>

                  <option value="General Dentistry">
                    General Dentistry
                  </option>

                  <option value="Cosmetic Dentistry">
                    Cosmetic Dentistry
                  </option>

                  <option value="Orthodontics">
                    Orthodontics
                  </option>

                </select>

              </div>

            </div>

            <button type="submit" className="primary-btn form-btn">

              <Calendar size={18} />

              Request Appointment

            </button>

            {submitted && (
              <p className="success-message">
                <CheckCircle size={17} />
                WhatsApp opened! Please click Send to submit your appointment request.
              </p>
            )}

          </form>

        </div>
      </section>

      {/* TESTIMONIALS */}

      <section className="testimonials section-padding">
        <div className="container">

          <div className="section-heading reveal">

            <span className="section-tag">
              PATIENT REVIEWS
            </span>

            <h2>
              What Our Patients
              <span> Say About Us</span>
            </h2>

            <p>
              Your trust and satisfaction are our biggest achievements.
            </p>

          </div>

          <div className="testimonial-grid">

            {testimonials.map((item, index) => (
              <div className="testimonial-card reveal" key={index}>

                <div className="stars">

                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} fill="currentColor" />
                  ))}

                </div>

                <p>"{item.text}"</p>

                <h4>{item.name}</h4>

                <small>Verified Patient</small>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT */}

      <section className="contact-section" id="contact">
        <div className="container contact-grid">

          <div>
            <span className="section-tag">
              GET IN TOUCH
            </span>

            <h2>We're Here To Help You Smile.</h2>
          </div>

          <div className="contact-item">

            <MapPin />

            <div>
              <strong>Our Location</strong>
              <p>Patna, Bihar, India</p>
            </div>

          </div>

          <div className="contact-item">

            <Mail />

            <div>
              <strong>Email Us</strong>
              <p>dentalcare@gmail.com</p>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="container footer-grid">

          <div className="footer-about">

            <a href="#home" className="logo footer-logo">

              <span className="logo-icon">
                <Smile />
              </span>

              Dental<span>Care.</span>

            </a>

            <p>
              Your trusted partner for modern dental care.
              Making every smile healthier and brighter.
            </p>

          </div>

          <div>

            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#doctors">Our Doctors</a>

          </div>

          <div>

            <h3>Our Services</h3>

            <a href="#services">Teeth Whitening</a>
            <a href="#services">Dental Implants</a>
            <a href="#services">Root Canal</a>
            <a href="#services">Orthodontics</a>

          </div>

          <div>

            <h3>Contact Us</h3>

            <p>
              <Phone size={15} />
              +91 8210563588
            </p>

            <p>
              <Mail size={15} />
              dentalcare@gmail.com
            </p>

            <p>
              <MapPin size={15} />
              Patna, Bihar
            </p>

          </div>

        </div>

        <div className="container footer-bottom">

          <p>© 2026 DentalCare. All Rights Reserved.</p>

          <a href="#home">Back to Top ↑</a>

        </div>

      </footer>

    </div>
  );
}

export default App;
