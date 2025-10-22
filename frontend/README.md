# DevSync Frontend

React frontend application for the DevSync Developer Workflow Dashboard.

## 🚀 Features

- **Modern React**: Built with React 18 and hooks
- **Vite Build Tool**: Fast development and building
- **TailwindCSS**: Utility-first CSS framework
- **Dark Mode**: Complete dark/light mode support
- **Responsive Design**: Mobile-first responsive design
- **Component Library**: Reusable UI components
- **Animations**: Smooth transitions with Framer Motion

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Framer Motion** - Animation library
- **Headless UI** - Accessible components
- **Lucide React** - Icon library

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable components
│   │   ├── ui/         # UI components
│   │   ├── Navbar.jsx
│   │   ├── LandingNav.jsx
│   │   ├── CommitList.jsx
│   │   ├── PRList.jsx
│   │   └── DeploymentStatus.jsx
│   ├── pages/          # Page components
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   └── RepoDetail.jsx
│   ├── context/        # React contexts
│   │   └── AuthContext.jsx
│   ├── hooks/          # Custom hooks
│   │   └── useDarkMode.jsx
│   ├── lib/            # Utility functions
│   │   ├── api.js
│   │   ├── auth.js
│   │   └── utils.js
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── package.json
└── env-template
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Backend server running

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp env-template .env
   # Edit .env with your API URL
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

```env
# Backend API URL
VITE_API_URL=http://localhost:4000

# GitHub OAuth (Optional)
VITE_GITHUB_CLIENT_ID=your_github_client_id

# Environment
VITE_NODE_ENV=development
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Secondary**: Gray (#6B7280)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

### Typography
- **Font Family**: Inter
- **Headings**: Font weights 600-700
- **Body**: Font weight 400
- **Code**: JetBrains Mono

### Components
- **Button**: Multiple variants and sizes
- **Card**: Flexible container component
- **Badge**: Status indicators
- **LoadingSpinner**: Loading states
- **EmptyState**: No data states

## 📱 Pages

### Landing Page
- Hero section with call-to-action
- Feature highlights
- Problem/solution sections
- Social links and footer

### Login Page
- GitHub OAuth integration
- Feature showcase
- Secure authentication flow

### Dashboard
- Repository overview
- Activity metrics
- Recent commits and PRs
- Quick navigation

### Repository Detail
- Repository information
- Commit history
- Pull requests
- Deployment status

## 🎯 Key Features

### Dark Mode
- System preference detection
- Manual toggle
- Persistent preference
- Smooth transitions

### Responsive Design
- Mobile-first approach
- Breakpoint system
- Touch-friendly interactions
- Optimized for all devices

### Performance
- Code splitting
- Lazy loading
- Optimized images
- Fast build times

## 🧪 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Code Quality
- ESLint configuration
- Prettier formatting
- Component documentation
- Type safety considerations

## 🚀 Deployment

### Vercel (Recommended)
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables

### Other Platforms
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 🎨 Customization

### Theming
- CSS custom properties
- TailwindCSS configuration
- Dark mode variables
- Component variants

### Adding Components
1. Create component in `src/components/`
2. Add to component library
3. Document props and usage
4. Add to storybook (if using)

## 📱 Mobile Support

- Touch gestures
- Responsive navigation
- Mobile-optimized forms
- Fast loading on slow connections

## 🔒 Security

- Environment variable protection
- Secure API calls
- Input validation
- XSS protection

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 🤝 Contributing

1. Follow the existing code style
2. Add tests for new features
3. Update documentation
4. Ensure responsive design
5. Test dark/light mode

## 📞 Support

For frontend-specific issues:
- Check browser console
- Verify API connectivity
- Test in different browsers
- Review component documentation

---

**Built with React and ❤️**
