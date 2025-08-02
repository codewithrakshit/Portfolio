# 🚀 Rakshit's Portfolio

A modern, elegant personal portfolio website showcasing my work as a developer, cybersecurity explorer, and curious human navigating the web.

## ✨ Features

### 🎨 **Design & UX**
- **Glassmorphic Design**: Beautiful floating navbar with backdrop blur effects
- **Dark Theme**: Sophisticated dark color scheme with custom HSL variables
- **Responsive Layout**: Optimized for all devices and screen sizes
- **Smooth Animations**: Fade-in effects and hover transitions throughout
- **Typewriter Effect**: Dynamic text animation on the homepage

### 📱 **Pages & Sections**
- **Homepage**: Elegant introduction with typewriter animation and social links
- **About**: Personal story with humorous tone and professional background
- **Side Hustles**: Showcase of projects including:
  - CodeStake (challenge-based learning platform)
  - Margdarshan (AI career suggestion tool)
  - Weather Dashboard (React weather app)
  - Veltro (shoe ecommerce website)
  - PlayBeats (hand gesture music app)
  - Aarohan Fest Website (college event page)
- **Dashboard**: Personal metrics tracking with:
  - Workout tracker with interactive calendar
  - Location tracking
  - Fitness statistics
  - Real-time data visualization
- **Blogs**: Coming soon section with engaging placeholder content
- **404 Page**: Fun, personalized error page with navigation options

### 🔧 **Technical Features**
- **TypeScript**: Full type safety and better development experience
- **React Router**: Client-side routing with smooth transitions
- **Tailwind CSS**: Utility-first styling with custom design system
- **shadcn/ui**: High-quality, accessible UI components
- **Vite**: Fast development and build tooling
- **Custom Animations**: Smooth fade-in and hover effects

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Icons**: React Icons
- **State Management**: React Hooks
- **Deployment**: Vercel/Netlify ready

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation bar with glassmorphic design
│   ├── ThemeToggle.tsx # Dark/light theme toggle
│   ├── TypewriterText.tsx # Animated typewriter component
│   └── ui/             # shadcn/ui components
├── pages/              # Page components
│   ├── Index.tsx       # Homepage
│   ├── About.tsx       # About page
│   ├── SideHustle.tsx  # Projects showcase
│   ├── Dashboard.tsx   # Personal metrics dashboard
│   ├── Blogs.tsx       # Blog page (coming soon)
│   └── NotFound.tsx    # 404 error page
├── lib/                # Utility functions and configurations
├── hooks/              # Custom React hooks
├── App.tsx             # Main app component with routing
├── main.tsx            # App entry point
└── index.css           # Global styles and CSS variables
```

## 🎨 Design System

### Colors (HSL Variables)
- **Primary**: Brand purple gradient (`238 73% 73%`)
- **Background**: Dark theme (`222 14% 8%`)
- **Foreground**: Light text (`210 40% 94%`)
- **Muted**: Subtle backgrounds (`220 13% 18%`)
- **Text variants**: Dimmed and subtle text colors

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300 (light), 400 (normal), 500 (medium), 600 (semibold)
- **Responsive**: Scales from mobile to desktop

### Components
- **Glassmorphic navbar**: Floating design with backdrop blur
- **Card layouts**: Rounded corners with subtle borders
- **Interactive elements**: Hover effects and smooth transitions
- **Gradient text**: Brand colors for emphasis

## 🌟 Key Features Explained

### Typewriter Animation
The homepage features a dynamic typewriter effect that cycles through different phrases about your work and interests, with bold keywords for emphasis.

### Dashboard Integration
The personal dashboard tracks workout sessions, location, and other life metrics with an interactive calendar and statistics cards.

### Responsive Design
Every page is fully responsive with mobile-first design principles, ensuring a great experience on all devices.

### Performance Optimized
- Vite for fast development and optimized builds
- Tailwind CSS for minimal CSS output
- React 18 features for better performance
- Lazy loading and code splitting ready

## 📝 Customization

### Adding New Projects
1. Edit `src/pages/SideHustle.tsx`
2. Add new project to the `projects` array
3. Include title, description, GitHub link, and tech tags

### Updating Personal Info
1. Edit content in respective page components
2. Update social links in `src/components/Navbar.tsx`
3. Modify dashboard data in `src/pages/Dashboard.tsx`

### Styling Changes
1. Modify CSS variables in `src/index.css`
2. Update Tailwind config in `tailwind.config.ts`
3. Customize component styles in respective files

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

### Other Platforms
The project is compatible with any static hosting platform that supports React applications.

## 🤝 Contributing

This is a personal portfolio project, but suggestions and feedback are welcome! Feel free to:
- Report bugs or issues
- Suggest new features
- Share design improvements
- Contribute to the codebase

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **Email**: codewithrakshit0@gmail.com
- **GitHub**: [@codewithrakshit](https://github.com/codewithrakshit)
- **LinkedIn**: [Rakshit Kriplani](https://linkedin.com/in/rakshit-kriplani)

---

Built with ❤️ by Rakshit using React, TypeScript, and Tailwind CSS.
