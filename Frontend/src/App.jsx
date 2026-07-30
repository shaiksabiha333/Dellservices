import React, { useState } from "react";

/**
 * Dell 3D Store — React conversion
 * Single-file component: paste into a Vite/CRA/Next project.
 * Uses inline <style> for the original CSS (kept 1:1 with the source design)
 * and React state to drive the single-page-app "page" switching that the
 * original did with vanilla JS + classList.
 */

const DELL_LOGO =
  "https://www.logo.wine/a/logo/Dell/Dell-Logo.wine.svg";

const SERVICES = [
  {
    title: "Screen Repair",
    desc: "Professional Dell display replacement and fixing.",
  },
  {
    title: "Battery Replacement",
    desc: "Original battery replacement with warranty support.",
  },
  {
    title: "Motherboard Repair",
    desc: "Advanced chipset and motherboard diagnostics service.",
  },
  {
    title: "SSD Upgrade",
    desc: "Boost your Dell laptop speed with SSD upgrades.",
  },
  {
    title: "Keyboard Repair",
    desc: "Complete keyboard replacement and servicing.",
  },
  {
    title: "Software Support",
    desc: "Windows installation and virus removal services.",
  },
];

const LOCATIONS = [
  {
    title: "BTM Layout",
    address: "Dell Service Center, BTM Layout 2nd Stage, Bengaluru",
    query: "Dell Service Center BTM Layout Bengaluru",
  },
  {
    title: "Indiranagar",
    address: "Dell Store, 100 Feet Road, Indiranagar Bengaluru",
    query: "Dell Store Indiranagar Bengaluru",
  },
  {
    title: "Koramangala",
    address: "Dell Service Hub, Koramangala 5th Block, Bengaluru",
    query: "Dell Service Hub Koramangala Bengaluru",
  },
  {
    title: "Whitefield",
    address: "Dell Experience Center, Whitefield Main Road, Bengaluru",
    query: "Dell Experience Center Whitefield Bengaluru",
  },
];

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "locations", label: "Locations" },
  { id: "contact", label: "Contact" },
];

function openLocation(query) {
  const url =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(query);
  window.open(url, "_blank");
}

export default function DellStore() {
  const [page, setPage] = useState("home");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [booking, setBooking] = useState({
  name: "",
  phone: "",
  service: "",
  issue: "",
});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
const handleBookingChange = (e) => {
  const { name, value } = e.target;

  setBooking((prev) => ({
    ...prev,
    [name]: value,
  }));
};
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:8080/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      alert("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } else {
      alert("Failed to send message.");
    }
  } catch (error) {
    console.error(error);
    alert("Server not reachable.");
  }
  };

const handleBookingSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:8080/api/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    });

    if (response.ok) {
      alert("Booking submitted successfully!");

      setBooking({
        name: "",
        phone: "",
        service: "",
        issue: "",
      });
    } else {
      alert("Booking failed.");
    }
  } catch (err) {
    console.error(err);
    alert("Backend server is not running.");
  }
};

  return (
    <div className="dell-store-root">
      <style>{CSS}</style>

      {/* BACKGROUND */}
      <div className="bg-animation">
        <div className="circle" />
        <div className="circle" />
        <div className="circle" />
      </div>

      {/* NAVBAR */}
      <nav>
        <div className="logo">
          <img src={DELL_LOGO} alt="Dell logo" />
        </div>

        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a onClick={() => setPage(item.id)}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HOME */}
      <section className={`page ${page === "home" ? "active" : ""}`}>
        <div className="hero">
          <div className="hero-text">
            <h1>
              Premium <span>Dell Store</span>
            </h1>

            <p>
              Advanced Dell repair and support center with premium laptop
              servicing, diagnostics and hardware solutions.
            </p>

            <button className="hero-btn" onClick={() => setPage("locations")}>
              Explore Locations
            </button>
          </div>

          <div className="laptop">
            <div className="screen">
              <img src={DELL_LOGO} alt="Dell logo" />
            </div>
            <div className="base" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className={`page ${page === "services" ? "active" : ""}`}>
        <h2 className="section-title">Repair Services</h2>

        <div className="grid">
          {SERVICES.map((service) => (
            <div className="card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "60px" }}>
  <h2 className="section-title">Book a Service</h2>

  <form className="contact-form" onSubmit={handleBookingSubmit}>
    <input
      type="text"
      name="name"
      placeholder="Your Name"
      value={booking.name}
      onChange={handleBookingChange}
      required
    />

    <input
      type="text"
      name="phone"
      placeholder="Phone Number"
      value={booking.phone}
      onChange={handleBookingChange}
      required
    />

    <select
      name="service"
      value={booking.service}
      onChange={handleBookingChange}
      required
      style={{
        width: "100%",
        padding: "16px",
        marginBottom: "18px",
        borderRadius: "15px",
        background: "#111827",
        color: "white",
        border: "none",
      }}
    >
      <option value="">Select Service</option>
      {SERVICES.map((service) => (
        <option key={service.title} value={service.title}>
          {service.title}
        </option>
      ))}
    </select>

    <textarea
      rows="5"
      name="issue"
      placeholder="Describe your issue"
      value={booking.issue}
      onChange={handleBookingChange}
      required
    />

    <button type="submit">Book Service</button>
  </form>
</div>
      </section>

      {/* LOCATIONS */}
      <section className={`page ${page === "locations" ? "active" : ""}`}>
        <h2 className="section-title">Bengaluru Store Locations</h2>

        <div className="grid">
          {LOCATIONS.map((loc) => (
            <div className="card" key={loc.title}>
              <h3>{loc.title}</h3>
              <p>{loc.address}</p>
              <button
                className="location-btn"
                onClick={() => openLocation(loc.query)}
              >
                Open in Google Maps
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className={`page ${page === "contact" ? "active" : ""}`}>
        <h2 className="section-title">Contact Us</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            rows={5}
            name="message"
            placeholder="Enter Your Message"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h2>Dell Store</h2>
            <p>
              Premium Dell repair solutions and advanced support services
              across Bengaluru locations.
            </p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            {NAV_ITEMS.map((item) => (
              <p key={item.id} onClick={() => setPage(item.id)}>
                {item.label}
              </p>
            ))}
          </div>

          <div className="footer-section">
            <h3>Support</h3>
            <p>Email: support@dellstore.com</p>
            <p>Phone: +91 9876543210</p>
            <p>24/7 Customer Assistance</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Dell Store | Premium 3D Experience
        </div>
      </footer>
    </div>
  );
}

const CSS = `
.dell-store-root *{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins',sans-serif;
}

.dell-store-root{
    background:#050816;
    color:white;
    min-height:100vh;
    position:relative;
}

/* BACKGROUND */

.dell-store-root .bg-animation{
    position:fixed;
    width:100%;
    height:100%;
    z-index:-1;
    overflow:hidden;
}

.dell-store-root .circle{
    position:absolute;
    border-radius:50%;
    background:rgba(77,163,255,0.15);
    animation:dellFloat 8s infinite ease-in-out;
}

.dell-store-root .circle:nth-child(1){
    width:300px;
    height:300px;
    top:10%;
    left:5%;
}

.dell-store-root .circle:nth-child(2){
    width:400px;
    height:400px;
    bottom:10%;
    right:5%;
    animation-delay:2s;
}

.dell-store-root .circle:nth-child(3){
    width:200px;
    height:200px;
    top:50%;
    left:50%;
    animation-delay:4s;
}

/* NAVBAR */

.dell-store-root nav{
    position:fixed;
    top:0;
    left:0;
    width:100%;
    padding:18px 60px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    background:rgba(255,255,255,0.05);
    backdrop-filter:blur(15px);
    border-bottom:1px solid rgba(255,255,255,0.1);
    z-index:1000;
}

.dell-store-root .logo{
    display:flex;
    align-items:center;
    gap:10px;
}

.dell-store-root .logo img{
    width:100px;
    filter:
    brightness(1.3)
    contrast(1.3)
    drop-shadow(0 0 18px rgba(77,163,255,0.8));
}

.dell-store-root nav ul{
    display:flex;
    gap:35px;
    list-style:none;
}

.dell-store-root nav ul li a{
    text-decoration:none;
    color:white;
    font-size:17px;
    cursor:pointer;
    transition:0.3s;
    position:relative;
}

.dell-store-root nav ul li a:hover{
    color:#4da3ff;
}

.dell-store-root nav ul li a::after{
    content:'';
    position:absolute;
    left:0;
    bottom:-5px;
    width:0%;
    height:2px;
    background:#4da3ff;
    transition:0.3s;
}

.dell-store-root nav ul li a:hover::after{
    width:100%;
}

/* PAGE */

.dell-store-root .page{
    display:none;
    width:100%;
    min-height:100vh;
    overflow:auto;
    padding:130px 80px 40px;
    animation:dellFade 0.8s ease;
}

.dell-store-root .page.active{
    display:block;
}

/* HERO */

.dell-store-root .hero{
    min-height:75vh;
    display:flex;
    justify-content:center;
    align-items:center;
    gap:80px;
    flex-wrap:wrap;
}

.dell-store-root .hero-text{
    flex:1;
}

.dell-store-root .hero-text h1{
    font-size:75px;
    line-height:1.1;
    margin-bottom:25px;
}

.dell-store-root .hero-text span{
    color:#4da3ff;
    text-shadow:0 0 20px rgba(77,163,255,0.8);
}

.dell-store-root .hero-text p{
    font-size:20px;
    color:#cbd5e1;
    line-height:1.9;
    margin-bottom:35px;
}

.dell-store-root .hero-btn{
    padding:16px 40px;
    border:none;
    border-radius:50px;
    background:linear-gradient(135deg,#4da3ff,#0b3d91);
    color:white;
    font-size:18px;
    cursor:pointer;
    transition:0.4s;
    box-shadow:0 15px 40px rgba(77,163,255,0.5);
}

.dell-store-root .hero-btn:hover{
    transform:translateY(-8px) scale(1.05);
}

/* 3D LAPTOP */

.dell-store-root .laptop{
    width:420px;
    height:280px;
    position:relative;
    transform-style:preserve-3d;
    transform:rotateX(18deg) rotateY(-18deg);
    animation:dellLaptopFloat 5s infinite ease-in-out;
}

.dell-store-root .screen{
    width:100%;
    height:230px;
    background:linear-gradient(135deg,#0b3d91,#4da3ff);
    border-radius:25px;
    border:4px solid #1e293b;
    display:flex;
    justify-content:center;
    align-items:center;
    box-shadow:
    0 0 50px rgba(77,163,255,0.5),
    0 30px 60px rgba(0,0,0,0.6);
}

.dell-store-root .screen img{
    width:160px;
}

.dell-store-root .base{
    width:460px;
    height:25px;
    background:#1e293b;
    position:absolute;
    bottom:-20px;
    left:-20px;
    border-radius:0 0 25px 25px;
}

/* TITLES */

.dell-store-root .section-title{
    text-align:center;
    font-size:55px;
    margin-bottom:50px;
    color:#4da3ff;
    text-shadow:0 0 15px rgba(77,163,255,0.5);
}

/* GRID */

.dell-store-root .grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
    gap:30px;
}

/* CARDS */

.dell-store-root .card{
    background:rgba(255,255,255,0.06);
    border:1px solid rgba(255,255,255,0.1);
    border-radius:30px;
    padding:30px;
    backdrop-filter:blur(12px);
    transition:0.5s;
    box-shadow:0 20px 50px rgba(0,0,0,0.4);
}

.dell-store-root .card:hover{
    transform:translateY(-10px) rotateY(8deg);
    box-shadow:0 25px 60px rgba(77,163,255,0.35);
}

.dell-store-root .card h3{
    font-size:28px;
    color:#4da3ff;
    margin-bottom:15px;
}

.dell-store-root .card p{
    color:#d1d5db;
    line-height:1.8;
}

/* MAP BUTTON */

.dell-store-root .location-btn{
    margin-top:20px;
    width:100%;
    padding:14px;
    border:none;
    border-radius:16px;
    background:linear-gradient(135deg,#4da3ff,#0b3d91);
    color:white;
    font-size:16px;
    cursor:pointer;
    transition:0.3s;
}

.dell-store-root .location-btn:hover{
    transform:translateY(-5px);
    box-shadow:0 10px 25px rgba(77,163,255,0.4);
}

/* CONTACT */

.dell-store-root .contact-form{
    max-width:650px;
    margin:auto;
    background:rgba(255,255,255,0.05);
    padding:40px;
    border-radius:30px;
    backdrop-filter:blur(15px);
}

.dell-store-root .contact-form input,
.dell-store-root .contact-form textarea{
    width:100%;
    padding:16px;
    margin-bottom:18px;
    border:none;
    border-radius:15px;
    background:#111827;
    color:white;
    font-size:16px;
    font-family:'Poppins',sans-serif;
}

.dell-store-root .contact-form button{
    width:100%;
    padding:16px;
    border:none;
    border-radius:18px;
    background:linear-gradient(135deg,#4da3ff,#0b3d91);
    color:white;
    font-size:18px;
    cursor:pointer;
}

/* FOOTER */

.dell-store-root .footer{
    background:#020617;
    padding:40px 80px 20px;
    border-top:1px solid rgba(255,255,255,0.1);
}

.dell-store-root .footer-content{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
    gap:40px;
}

.dell-store-root .footer-section h2,
.dell-store-root .footer-section h3{
    color:#4da3ff;
    margin-bottom:15px;
}

.dell-store-root .footer-section p{
    color:#cbd5e1;
    line-height:1.8;
    cursor:pointer;
}

.dell-store-root .footer-bottom{
    text-align:center;
    margin-top:30px;
    padding-top:20px;
    border-top:1px solid rgba(255,255,255,0.1);
    color:#94a3b8;
}

/* ANIMATIONS */

@keyframes dellLaptopFloat{
    0%{ transform:rotateX(18deg) rotateY(-18deg) translateY(0); }
    50%{ transform:rotateX(18deg) rotateY(-18deg) translateY(-20px); }
    100%{ transform:rotateX(18deg) rotateY(-18deg) translateY(0); }
}

@keyframes dellFloat{
    0%{ transform:translateY(0); }
    50%{ transform:translateY(-40px); }
    100%{ transform:translateY(0); }
}

@keyframes dellFade{
    from{ opacity:0; transform:translateY(20px); }
    to{ opacity:1; transform:translateY(0); }
}

/* RESPONSIVE */

@media(max-width:900px){
    .dell-store-root .hero{
        flex-direction:column;
        text-align:center;
    }

    .dell-store-root .hero-text h1{
        font-size:50px;
    }

    .dell-store-root nav{
        flex-direction:column;
        gap:20px;
        padding:20px;
    }

    .dell-store-root .page{
        padding:170px 25px 40px;
    }
}
`;