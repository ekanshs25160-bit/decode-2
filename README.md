# Project 2: Build a Personal Landing Page — Decode's Frontend Challenge

**Task:** Create a fully responsive, mobile-first personal landing page that highlights a professional profile, demonstrates core frontend skills (HTML, CSS, JS), and follows specific structure and UX requirements.

---

## 🎯 Objectives
* Build a production-ready responsive layout using a mobile-first approach with a single breakpoint (at `min-width: 768px`).
* Design a clean, professional UI using CSS variables, custom focus rings, and semantic HTML structure.
* Implement a smooth vanilla JavaScript mobile navigation toggle with proper accessibility attributes (`aria-expanded`) and keyboard support.
* Ensure 100% compliance with all layout, typography, color, and interactive constraints specified below.

---

## 🛠️ Technical Constraints & Specifications

### 1. Layout and Breakpoints

* **Mobile-first design approach required.**
* **Exactly one media query breakpoint** at `min-width: 768px`.

**Mobile layout (Default/Base Styles):**
* Navigation: Stacked vertically, hidden by default; revealed on toggle.
* Hero: Full-width centered layout with single-column stacked CTAs.
* Content: Single-column layout with no multi-column grids.

**Desktop layout (min-width: 768px):**
* Navigation: Horizontal layout, no toggle required.
* Hero: Side-by-side layout with text on left and hero image on right.
* CTAs: Inline row.
* Content: All grids switch to multi-column layout as described in Features and Dashboard sections.

### 2. Visual Design Requirements

**Colors (Use CSS variables):**

| Role              | CSS Variable                    | Value (Hex)   |
|-------------------|---------------------------------|---------------|
| Background        | `--bg-main`                     | `#F8F9FA`     |
| Surface / Card    | `--bg-surface`                  | `#FFFFFF`     |
| Text Primary      | `--text-main`                   | `#1A1A1A`     |
| Text Secondary    | `--text-secondary`              | `#666666`     |
| Border / Divide   | `--border-color`                | `#E5E5E5`     |
| Brand Accent      | `--accent-sky`                  | `#007BFF`     |
| Accent Hover      | `--accent-sky-hover`            | `#0056B3`     |
| Interactive Focus | `--accent-focus-ring`           | `#709FFF`     |

**Typography:**

| Element                 | Font Family                       | Fallbacks                    |
|-------------------------|-----------------------------------|------------------------------|
| Headings                | `Manrope, sans-serif`             | `-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif` |
| Body text               | `Inter, sans-serif`               | `-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif` |

**Sizing:**

| Element               | Font size / Dimensions                                              |
|-----------------------|---------------------------------------------------------------------|
| Primary Heading (`<h1>`) | 3.75rem / 60px                                                       |
| Secondary Heading (`<h2>`) | 2.5rem / 40px                                                       |
| Hero CTAs           | Min-target size compliance: 2.75rem / 44px (or inline with buttons) |

**Styling Rules:**

1. **Custom Focus Rings:**
   - All interactive elements (buttons, links, input fields, nav items) must use `box-shadow` for focus rings, NOT the browser default outline.
   - Use `--accent-focus-ring` variable value.

2. **Button Styling:**
   - All primary buttons must use `border-radius: 0.75rem;` for rounded corners.

### 3. HTML Semantic Structure (Required Elements & Hierarchy)

**Full Semantic Structure to Follow:**

```html
<body id="app">

  <header id="pageHeader" role="banner">
    <div class="header-container">
      <a id="logo" href="#" class="nav-link">Antigravity</a>
      <nav id="navMenu" aria-label="Main navigation">
        <ul role="list">
          <li><a href="#" class="nav-link">Product</a></li>
          <li><a href="#" class="nav-link">Features</a></li>
          <li><a href="#" class="nav-link">Pricing</a></li>
          <li><a href="#" class="nav-link">About</a></li>
          <li><a href="#" class="nav-btn-primary">Sign In</a></li>
        </ul>
      </nav>
      <button id="navToggle" aria-expanded="false" aria-controls="navMenu">☰</button>
    </div>
  </header>

  <main>

    <section id="hero" class="hero-section">
      <div class="hero-content">
        <h1 id="heroHeading">Unleash Your Team's Potential</h1>
        <p id="heroSubtext">The modern dashboard platform designed for speed, clarity, and performance.</p>
        <div class="hero-actions">
          <a id="ctaPrimary" href="#" class="cta-primary">Start Now</a>
          <a id="ctaSecondary" href="#" class="cta-secondary">Request Demo</a>
        </div>
      </div>
      <img id="heroImg" src="https://images.unsplash.com/photo-1666885376969-9b410301c2a5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="People collaborating around a digital dashboard">
    </section>

    <section id="features" class="features-section">
      <h2>Streamline Your Workflow</h2>
      <div class="features-grid">
        <!-- 3 feature cards identical in structure -->
        <article class="feature-card">
          <div class="card-icon">⚡</div>
          <h3>Blazing Fast</h3>
          <p>Optimized for speed and real-time performance right out of the box.</p>
          <a href="#" class="feature-link">Learn more</a>
        </article>

        <article class="feature-card">
          <div class="card-icon">🔒</div>
          <h3>Enterprise Security</h3>
          <p>Built with security at the core to protect your most critical data.</p>
          <a href="#" class="feature-link">Learn more</a>
        </article>

        <article class="feature-card">
          <div class="card-icon">📊</div>
          <h3>Data-Driven</h3>
          <p>Turn complex information into clear, actionable insights.</p>
          <a href="#" class="feature-link">Learn more</a>
        </article>
      </div>
    </section>

    <section id="simulator" class="simulator-section">
      <h2>System Capacity Simulator</h2>
      <div class="simulator-card">
        <div class="simulator-inputs">
          <div class="input-group">
            <label for="nodeSlider">Active Nodes</label>
            <input type="range" id="nodeSlider" min="1" max="64" value="10">
            <div class="input-value" id="nodeDisplay">10</div>
          </div>

          <div class="input-group">
            <label for="trafficSelect">Traffic Multiplier</label>
            <select id="trafficSelect">
              <option value="1">1x (Low)</option>
              <option value="2">2x (Medium)</option>
              <option value="3">3x (High)</option>
              <option value="4">4x (Max)</option>
            </select>
          </div>
        </div>

        <div class="simulator-outputs">
          <div class="output-item">
            <span class="label">Compute Capacity</span>
            <span class="value" id="computeOutput">40.0 GHz</span>
            <div class="progress-bar-track"><div id="computeBar" class="progress-fill"></div></div>
          </div>
          <div class="output
