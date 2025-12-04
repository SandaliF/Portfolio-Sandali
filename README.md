# Personal Portfolio Website

A modern, fully responsive personal portfolio website built with Next.js, React, TypeScript, and Tailwind CSS. Features a clean, elegant design with smooth animations, dark mode support, and easy customization.

## 🚀 Features

- **Modern Design**: Clean and professional UI with smooth animations
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Dark Mode**: Toggle between light and dark themes with persistent preference
- **Smooth Scrolling**: Seamless navigation between sections
- **Animations**: Beautiful animations powered by Framer Motion
- **Easy Customization**: Centralized data file for easy content updates
- **SEO Optimized**: Built with Next.js for optimal performance and SEO
- **Type Safe**: Full TypeScript support

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (React 18)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
portfolio-website/
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout with theme provider
│   └── page.tsx             # Main page component
├── components/
│   ├── sections/            # Page sections
│   │   ├── Hero.tsx         # Hero/landing section
│   │   ├── About.tsx        # About me section
│   │   ├── Skills.tsx       # Skills showcase
│   │   ├── Projects.tsx     # Projects grid
│   │   ├── Experience.tsx    # Experience & achievements timeline
│   │   └── Contact.tsx      # Contact form
│   ├── Navbar.tsx           # Navigation bar
│   ├── Footer.tsx           # Footer with social links
│   ├── ThemeProvider.tsx    # Dark mode context provider
│   └── ThemeToggle.tsx      # Theme toggle button
├── data/
│   └── portfolioData.ts     # Centralized data file (EASY TO CUSTOMIZE)
├── public/
│   └── images/             # Place your images here
│       └── project1.jpg    # Project images (optional)
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## ✏️ Customization Guide

### 1. Personal Information

Edit `data/portfolioData.ts` to update your personal information:

```typescript
export const personalInfo = {
  name: 'Your Name',
  title: 'Your Title',
  email: 'your.email@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  location: 'Your Location',
  university: 'Your University',
  department: 'Your Department',
  about: `Your about text here...`,
}
```

### 2. Skills

Update the skills array in `data/portfolioData.ts`:

```typescript
export const skills = [
  {
    name: 'React',
    icon: FaReact,  // Import from react-icons
    category: 'Frontend',
    color: 'text-blue-500',
  },
  // Add more skills...
]
```

**Available icon libraries:**
- `react-icons/fa` - Font Awesome
- `react-icons/si` - Simple Icons
- `react-icons/tb` - Tabler Icons
- `react-icons/md` - Material Design
- And more from [React Icons](https://react-icons.github.io/react-icons/)

### 3. Projects

Modify the projects array in `data/portfolioData.ts`:

```typescript
export const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description...',
    technologies: ['React', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/yourusername/project',
    liveUrl: 'https://your-project.vercel.app',
    image: '/images/project1.jpg', // Optional
  },
  // Add more projects...
]
```

**Adding Project Images:**
1. Create a `public/images/` folder
2. Add your project images (e.g., `project1.jpg`, `project2.jpg`)
3. Update the `image` property in the projects array

### 4. Experience & Achievements

Update the experiences array in `data/portfolioData.ts`:

```typescript
export const experiences = [
  {
    id: 1,
    type: 'achievement', // or 'experience'
    title: 'Your Achievement/Experience',
    organization: 'Organization Name',
    period: '2023 - Present',
    description: 'Description...',
    icon: '🏆', // Emoji or icon
  },
  // Add more...
]
```

### 5. Colors & Theme

Customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Update these values to change the primary color
        500: '#0ea5e9', // Main primary color
        600: '#0284c7',
        // ... more shades
      },
    },
  },
}
```

### 6. Profile Image

1. Add your profile image to `public/images/profile.jpg` (or any name)
2. Update `components/sections/About.tsx`:

```tsx
<img 
  src="/images/profile.jpg" 
  alt="Your Name"
  className="w-full h-full object-cover rounded-2xl"
/>
```

Replace the placeholder div with the actual image element.

## 🎨 Sections Overview

### Hero Section
- Name and title display
- Call-to-action buttons
- Animated background blobs
- Smooth scroll indicator

### About Section
- Personal introduction
- Profile image placeholder
- Key highlights
- Customizable about text

### Skills Section
- Filterable skill categories
- Icon-based skill display
- Hover animations
- Responsive grid layout

### Projects Section
- Project cards with images
- Technology tags
- GitHub and live demo links
- Hover effects

### Experience Section
- Timeline layout
- Alternating left/right cards
- Experience and achievements
- Icon support

### Contact Section
- Contact information
- Contact form (UI only)
- Form validation
- Success/error states

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Deploy**
   - Click "Deploy"
   - Your site will be live in minutes!

### Alternative Deployment Options

- **Netlify**: Similar to Vercel, supports Next.js
- **GitHub Pages**: Requires static export (`next export`)
- **Other platforms**: Any platform supporting Node.js

## 🔧 Building for Production

```bash
npm run build
npm start
```

## 📝 Notes

- **Contact Form**: The contact form is UI-only. To enable email functionality:
  - Integrate with [EmailJS](https://www.emailjs.com/)
  - Set up a backend API endpoint
  - Use a service like Formspree or Netlify Forms

- **Images**: Add your images to the `public/images/` folder and reference them as `/images/filename.jpg`

- **SEO**: Update metadata in `app/layout.tsx` for better SEO

- **Analytics**: Consider adding Google Analytics or Vercel Analytics

## 🐛 Troubleshooting

**Issue**: Styles not applying
- Solution: Ensure Tailwind CSS is properly configured and restart the dev server

**Issue**: Dark mode not working
- Solution: Check that `darkMode: 'class'` is set in `tailwind.config.js`

**Issue**: Images not loading
- Solution: Ensure images are in the `public` folder and paths start with `/`

**Issue**: Build errors
- Solution: Run `npm install` again and check for TypeScript errors

## 📄 License

This project is licensed under the MIT License - feel free to use it for your own portfolio!

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

## 📧 Contact

For questions or suggestions, feel free to reach out!

---

**Made with ❤️ using Next.js and Tailwind CSS**

