# 🚀 Danh Công - Portfolio Site

A modern, desktop-focused portfolio website for a software engineering student and backend developer. Built with React and Vite, featuring a horizontal scrolling layout that presents information in a clean, presentation-style format.

## ✨ Features

- **Horizontal Scroll Layout**: Page-based navigation (4 pages total)
- **Desktop Optimized**: Designed specifically for desktop viewing
- **Dark Modern Theme**: Professional dark UI with accent colors
- **Smooth Animations**: Polished transitions and hover effects
- **Responsive Typography**: Clear hierarchy and readability
- **Contact Form Integration**: Email support via Formspree
- **GitHub Integration**: Direct links to projects and profile

## 📄 Pages Overview

### Page 1: Hero/Intro

- Profile introduction
- Avatar and name
- Professional title and bio
- Social media links (GitHub, LinkedIn, Facebook, Email)
- Call-to-action to scroll

### Page 2: About + Skills

- **About Section**
  - Personal introduction
  - Career focus areas
  - Key achievements highlights

- **Skills Section**
  - Backend technologies (Java, Python, MySQL, JDBC, Spring)
  - Frontend basics (JavaScript, HTML/CSS, React)
  - Tools & platforms (Git, GitHub, IntelliJ, VS Code, Postman, Docker)
  - Currently learning (Redis, Microservices, Clean Architecture)

### Page 3: Featured Projects

- Bookstore Backend Service (Java, MySQL, JDBC)
- Smart School Bus Tracker (JavaScript, Real-time Processing)
- Each project includes:
  - Description and key achievements
  - Technology stack
  - Link to GitHub repository

### Page 4: Contact

- Direct contact methods (Email, GitHub, LinkedIn)
- Contact form to send messages
- Footer with copyright and tagline

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **CSS3** - Styling with custom properties
- **Formspree** - Email form handling

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

```bash
cd react-portfolio
npm install
npm run dev
```

Visit `http://localhost:5173`

---

## ⚙️ SETUP & CUSTOMIZATION

### Essential: Setup Email Form

The contact form requires Formspree to send emails. Follow these steps:

1. Visit [formspree.io](https://formspree.io)
2. Create an account with your email (danhcong6205@gmail.com)
3. Create a new form and get your **Form ID**
4. Open `src/components/pages/ContactPage.jsx`
5. Replace `YOUR_FORM_ID` on line 29:
   ```javascript
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```
6. Test the form!

### Customize Hero Section

**File**: `src/components/pages/Hero.jsx`

Update these lines:

```javascript
// Line 11 - Avatar image
src="https://avatars.githubusercontent.com/u/177699887"

// Line 18-19 - Name and social handle
<h1 className="hero-name">Danh Công</h1>
<p className="hero-subtitle">@KongDanh</p>

// Line 21 - Professional title
<p className="hero-title">Backend Developer & Software Engineering Student</p>

// Line 25-27 - Bio
<p className="hero-bio">
  Building scalable backend systems with clean architecture & OOP principles
</p>

// Line 31-32 - Tagline
<p className="hero-tagline">
  "Focus on practical solutions, not just code."
</p>

// Line 34-52 - Social links (update href attributes)
GitHub, LinkedIn, Facebook, Email links
```

### Update Skills

**File**: `src/components/pages/AboutSkills.jsx`

Update the `skillsData` object (lines 6-11):

```javascript
const skillsData = {
  backend: ["Java", "Python", "MySQL", "JDBC", "Spring Framework"],
  frontend: ["JavaScript", "HTML/CSS", "React"],
  tools: ["Git", "GitHub", "IntelliJ IDEA", "VS Code", "Postman", "Docker"],
  learning: ["Redis", "Microservices", "Clean Architecture"],
};
```

Also update About section text (lines 20-27):

```javascript
<p className="as-text">
  I'm a Software Engineering student at Saigon University with a passion for...
</p>
```

### Update Projects

**File**: `src/components/pages/Portfolio.jsx`

Update the `projects` array (lines 6-37):

```javascript
const projects = [
  {
    id: 1,
    title: "Project Name",
    date: "2025",
    type: "Course/Type",
    description: "Project description...",
    technologies: ["Java", "MySQL"],
    highlights: ["Achievement 1", "Achievement 2"],
    github: "https://github.com/username/repo",
  },
];
```

### Update Contact Section

**File**: `src/components/pages/ContactPage.jsx`

Update contact links (lines 83-102):

```javascript
// Email
<a href="mailto:danhcong6205@gmail.com" ...>

// GitHub
href="https://github.com/kongdanh"

// LinkedIn
href="https://www.linkedin.com/in/danh-công/"
```

---

## 🎨 Styling & Colors

The portfolio uses these colors:

- **Primary Accent**: `#1e5a96` (Blue)
- **Dark Background**: `#0f0f0f`, `#1a1a2e`
- **Light Text**: `#d0d0d0`, `#b0b0b0`

To change accent color globally, search and replace `#1e5a96` in:

- `src/components/pages/Hero.css`
- `src/components/pages/AboutSkills.css`
- `src/components/pages/Portfolio.css`
- `src/components/pages/ContactPage.css`

---

## 📦 Building & Deployment

### Build for Production

```bash
npm run build
```

Output: `dist/` folder

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Build project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist/` folder

### Deploy to GitHub Pages

1. Update `vite.config.js`:
   ```javascript
   export default {
     base: "/your-repo-name/",
   };
   ```
2. Push to GitHub
3. Enable Pages in repository settings

---

## 📁 Project Structure

```
src/
├── components/
│   └── pages/
│       ├── Hero.jsx              (Page 1 - Intro)
│       ├── Hero.css
│       ├── AboutSkills.jsx        (Page 2 - About + Skills)
│       ├── AboutSkills.css
│       ├── Portfolio.jsx          (Page 3 - Projects)
│       ├── Portfolio.css
│       ├── ContactPage.jsx        (Page 4 - Contact)
│       └── ContactPage.css
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## 🔄 Quick Update Workflow

1. **Identify the page** you want to edit (Hero, About, Projects, Contact)
2. **Open the corresponding .jsx file** in `src/components/pages/`
3. **Find the data object** or text you want to change
4. **Save the file** - hot reload works automatically
5. **Refresh browser** to see changes

### Example: Add a new technology

Open `src/components/pages/AboutSkills.jsx`:

```javascript
const skillsData = {
  backend: ["Java", "Python", "MySQL", "JDBC", "Spring Framework", "NEW_TECH"],
  // ...
};
```

---

## 🐛 Troubleshooting

| Problem                   | Solution                                                    |
| ------------------------- | ----------------------------------------------------------- |
| Form not sending          | Check Formspree Form ID is correct & email verified         |
| Images broken             | Verify URLs are HTTPS and publicly accessible               |
| Styles not working        | Clear cache: Ctrl+Shift+Delete, then rebuild                |
| Horizontal scroll glitchy | Check that viewport is full screen (1920x1080+ recommended) |

---

## 📝 Before Going Live Checklist

- [ ] Updated all personal information
- [ ] Added correct profile avatar
- [ ] Updated projects and descriptions
- [ ] All social links are correct
- [ ] Formspree email form is set up
- [ ] Contact form works
- [ ] All links are valid
- [ ] Tested on desktop (primary target)
- [ ] Built production version: `npm run build`
- [ ] Deployed to hosting service

---

## 📞 Contact Information

- **Email**: danhcong6205@gmail.com
- **GitHub**: https://github.com/kongdanh
- **LinkedIn**: https://www.linkedin.com/in/danh-công/
- **Facebook**: https://facebook.com/cong.danh.112005

---

## 🎯 Future Ideas

- Dark/Light mode toggle
- Project filtering by technology
- Blog/Articles section
- Testimonials
- Analytics
- Multi-language support
- Smooth scroll wheel navigation

---

## 📝 Notes

- **Desktop-optimized**: Primary design target is 1920x1080 desktop
- **Horizontal scrolling**: Main navigation method
- **No backend required**: Static site, can be deployed anywhere
- **Easy updates**: All content in component files
- **Fast performance**: Built with Vite for instant HMR

---

## 📄 License

MIT License - Use freely for your portfolio!

---

**Built with**: React + Vite  
**Theme**: Dark + Blue Accent  
**Last Updated**: March 2026

Happy coding! 🚀
