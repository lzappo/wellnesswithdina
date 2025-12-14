# Wellness With Dina

A clean and modern website for female fitness coach Dina, built with React using a mobile-first approach and reusable components.

## Features

- **Mobile-First Design**: Fully responsive design optimized for all devices
- **Reusable Components**: Modular component architecture for easy maintenance
- **Modern UI**: Clean, elegant design with smooth animations
- **Interactive Navigation**: Responsive navbar with mobile menu
- **Hero Section**: Eye-catching landing section with call-to-action
- **About Section**: Personal introduction with statistics
- **Services Section**: Comprehensive display of coaching services
- **Testimonials**: Client success stories and reviews
- **Contact Form**: Easy-to-use contact form with social media links
- **Professional Footer**: Complete footer with links and branding

## Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **CSS3**: Custom CSS with CSS variables for theming
- **React Icons**: Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
wellness-with-dina/
├── src/
│   ├── components/
│   │   ├── About/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Contact/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── Navbar/
│   │   ├── Section/
│   │   ├── Services/
│   │   └── Testimonials/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Reusable Components

- **Button**: Customizable button with variants (primary, outline) and sizes
- **Card**: Flexible card component with default and featured variants
- **Section**: Container component for consistent section styling
- **Navbar**: Responsive navigation with mobile menu
- **Hero**: Landing section with animations
- **About**: Profile section with statistics
- **Services**: Service cards in a responsive grid
- **Testimonials**: Client testimonial cards
- **Contact**: Contact form with social links
- **Footer**: Site footer with links and branding

## Customization

### Colors

Update the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #e91e63;
  --primary-dark: #c2185b;
  --secondary-color: #ff6b9d;
  --accent-color: #ffd6e7;
  /* ... more variables */
}
```

### Content

Update the content directly in each component file:
- Hero content: `src/components/Hero/Hero.jsx`
- About content: `src/components/About/About.jsx`
- Services: `src/components/Services/Services.jsx`
- Testimonials: `src/components/Testimonials/Testimonials.jsx`
- Contact info: `src/components/Contact/Contact.jsx`

## License

This project is open source and available for personal and commercial use.

## Contact

For questions or support, please contact Dina at dina@wellnesswithdina.com




