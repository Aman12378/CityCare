# 🏙️ CityCare - Modern Public Service Portal & Civic Hub

**CityCare** is a modern, responsive, animated, and accessible web application designed to empower citizens with seamless access to municipal services, 24/7 emergency hotlines, public transit schedules, city announcements, and issue reporting.

---

## ✨ Features

- **🎨 Modern Design System**: Built with Vanilla CSS, featuring custom HSL tokens, sleek glassmorphism, responsive grids, and full **Dark Mode** support (`[data-theme="dark"]`).
- **🚨 24/7 Emergency Hub**: Quick single-click emergency dial cards (Unified 112, Police, Fire, Medical, Disaster Control) and local hospital/police station locator.
- **🏛️ Municipal Services Catalog**: Comprehensive catalog for vital certificates, trade licenses, water connections, and an **Interactive Property Tax Estimator Widget**.
- **🚌 Public Transit Tracker**: Real-time searchable city bus schedules, metro line corridors, EV charging stations, and smart parking spot status.
- **📢 Public Notices & Bulletins**: Filterable municipal announcements, news feed by categories (Road, Utilities, Events, Health), and downloadable circulars.
- **📝 Citizen Issue & Grievance Reporting**: Interactive complaint submission form with live validation, toast notification reference generation, and an **Animated Complaint Status Progress Tracker**.
- **✨ CSS Keyframe Animations**: Scroll reveal animations (`Intersection Observer`), pulse glow indicators, modal popups, and smooth accordion transitions.

---

## 📁 Project Structure

```text
CityCare/
├── index.html          # Main Portal Homepage & Hero Banner
├── emergency.html      # Dedicated 24/7 Emergency Helplines & Safety Protocols
├── services.html       # Municipal E-Services & Live Tax Estimator
├── service.html        # Redirect wrapper for Services catalog
├── transport.html      # Public Transport Bus Schedules & EV Hubs
├── announcements.html  # Municipal Advisories & News Feed
├── contact.html        # Support Desk & Live Complaint Tracker
├── style.css           # Modern Design System, Theme Tokens & CSS Animations
├── main.js            # Interactive JS logic (Theme Switcher, Scroll Observer, Filters, Modals)
└── README.md           # Project Documentation
```

---

## 🚀 Quick Start

### Running Locally

No complex dependencies or node setup required!

1. **Direct File Viewing**: Simply open `index.html` in your browser.
2. **VS Code Live Server**: Open the project folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
3. **Using Python**:
   ```bash
   python -m http.server 8000
   ```
   Navigate to `http://localhost:8000` in your browser.

---

## 🛠️ Tech Stack

- **HTML5**: Semantic tags, accessibility (`aria-labels`), SVG icons.
- **CSS3**: CSS Custom Variables, Flexbox/Grid, Glassmorphism, Keyframe Animations.
- **JavaScript (ES6+)**: DOM Manipulation, Intersection Observer, LocalStorage theme state.

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
