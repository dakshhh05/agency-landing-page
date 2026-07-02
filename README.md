# Agency AI — Digital Agency Landing Page

A modern, animated single-page landing page for a digital marketing agency built with **React 19**, **Vite 8**, and **Tailwind CSS v4**. Features scroll-triggered animations, dark/light theme support, a custom cursor, and interactive service cards with mouse-tracking gradient effects.

---

## ✨ Features

### 🧭 Navigation
- Sticky navbar with backdrop blur effect
- Responsive mobile sidebar with hamburger menu
- Smooth scroll navigation via anchor links
- "Connect" CTA button linking to the contact section

### 🎨 Theming
- Dark / Light mode toggle with sun/moon icons
- Persists user preference in `localStorage`
- Auto-detects system preference via `prefers-color-scheme`
- Theme-aware logo and icon swaps across the entire page

### 🖱️ Custom Cursor
- Native cursor hidden globally
- Dual-element custom cursor — a small filled dot that tracks instantly and a larger trailing ring with smooth easing
- GPU-accelerated via `translate3d` and `requestAnimationFrame`
- Automatically hides when the mouse leaves the viewport

### 🏠 Hero Section
- Trust badge with group avatars ("Trusted by 10k+ people")
- Large headline with gradient-colored text
- Decorative background blob (light mode only)
- Staggered entrance animations

### 🏢 Social Proof
- Logo strip of trusted brands: Microsoft, Zoom, Rakuten, Coinbase, Airbnb, Google
- Staggered fade-in reveal on scroll

### 🛠️ Services
- 4 service cards: Advertising, Social Media, Content Writing, Digital Marketing
- **Mouse-tracking gradient glow** — a blurred gradient circle follows the cursor within each card
- Hover scale effects and scroll-triggered animations

### 💼 Portfolio
- 3 project showcase cards in a responsive grid
- Project thumbnails with hover scale-up effect
- Staggered scroll animations

### 👥 Team
- 8 team member cards with external profile photos
- Responsive grid layout (2 → 3 → 4 columns)
- Hover interactions and staggered reveal

### 📬 Contact
- Contact form with Name, Email, and Message fields with icon labels
- Form submissions handled via [Web3Forms](https://web3forms.com/) (serverless, no backend required)
- Toast notifications for success/error feedback using react-hot-toast
- Staggered field animations on scroll

### 📧 Footer
- Newsletter subscription form (email input + subscribe button)
- Duplicated navigation links
- Social media icons (Facebook, Instagram, LinkedIn, Twitter) with hover effects
- Copyright notice

### 🎬 Animations
- Scroll-triggered reveals on nearly every section using Motion (Framer Motion)
- Staggered children animations for lists and grids
- Animations play once on first scroll into view
- Varied animation types: fade + slide, fade + scale, fade-only

---

## 🧰 Tech Stack

| Layer        | Technology                                                                 | Version  |
| ------------ | -------------------------------------------------------------------------- | -------- |
| Framework    | [React](https://react.dev/)                                               | 19.2.6   |
| Build Tool   | [Vite](https://vite.dev/)                                                 | 8.0.12   |
| Styling      | [Tailwind CSS](https://tailwindcss.com/) with `@tailwindcss/vite`         | 4.3.1    |
| Animations   | [Motion](https://motion.dev/) (Framer Motion)                             | 12.41.0  |
| Toasts       | [react-hot-toast](https://react-hot-toast.com/)                           | 2.6.0    |
| Forms        | [Web3Forms](https://web3forms.com/) (serverless form API)                 | —        |
| Fonts        | [Manrope](https://fonts.google.com/specimen/Manrope) (primary), [Space Mono](https://fonts.google.com/specimen/Space+Mono) (monospace) via Google Fonts | —        |
| Linting      | [ESLint](https://eslint.org/) with React Hooks & React Refresh plugins    | 10.3.0   |

---

## 📁 Project Structure

```
Agency landing page/
├── public/                          # Static assets (favicon)
├── src/
│   ├── assets/
│   │   ├── assets.js                # Centralized asset imports & data exports
│   │   ├── *.svg                    # Icons (logo, menu, social, service icons)
│   │   └── *.png                    # Images (hero, work samples, backgrounds, logos)
│   ├── Components/
│   │   ├── Navbar.jsx               # Sticky navbar with mobile sidebar
│   │   ├── Hero.jsx                 # Hero section with headline & trust badge
│   │   ├── TrustedBy.jsx            # Company logo strip
│   │   ├── Services.jsx             # Services section (data + layout)
│   │   ├── ServiceCard.jsx          # Individual service card with glow effect
│   │   ├── OurWork.jsx              # Portfolio showcase grid
│   │   ├── Team.jsx                 # Team member grid
│   │   ├── Contact.jsx              # Contact form with Web3Forms integration
│   │   ├── Footer.jsx               # Footer with newsletter & social links
│   │   ├── ThemeToggle.jsx          # Dark/light mode toggle button
│   │   └── Title.jsx                # Reusable section title component
│   ├── App.jsx                      # Root component (layout + custom cursor logic)
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global styles, Tailwind imports, theme tokens
├── .env                             # Environment variables (not committed to git)
├── index.html                       # HTML entry point
├── vite.config.js                   # Vite configuration
├── package.json                     # Dependencies & scripts
└── eslint.config.js                 # ESLint configuration

```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd "Agency landing page"

# Install dependencies
npm install
```

### Environment Variables

To enable the contact form functionality, you will need to set up an environment variable for Web3Forms.

1. Get your free Access Key from [Web3Forms](https://web3forms.com/).
2. Create a `.env` file in the root directory of the project.
3. Add your access key to the `.env` file:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here
```

### Development

```bash
# Start the dev server with hot module replacement
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

### Build for Production

```bash
# Create an optimized production build
npm run build

# Preview the production build locally
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

---

## 🎨 Design System

| Token             | Value     | Usage                                  |
| ----------------- | --------- | -------------------------------------- |
| `--color-primary` | `#5044E5` | Buttons, links, accent elements        |
| Gradient          | `#5044E5 → #4d8cea` | Hero headline gradient text   |
| Font (Primary)    | Manrope   | All body and heading text              |
| Font (Monospace)  | Space Mono | Decorative / code elements            |
| Dark variant      | `.dark` class on `<html>` | Tailwind custom dark variant |
