# Dashfolio v2.0 - Setup & Quick Start Guide

## 🚀 What's New in v2.0

Dashfolio has been completely redesigned with a modern, professional aesthetic. Here's what you get:

### ✨ Major Features
- **Modern UI Design** - Beautiful gradients, animations, and glassmorphism effects
- **Component Library** - Reusable, accessible components (Button, Card, Modal, Form, Badge)
- **Custom Hooks** - `useFetch` and `useLocalStorage` for common patterns
- **Utility Functions** - 15+ helper functions for common operations
- **Loading States** - Skeleton components for graceful loading
- **Smooth Animations** - Professional transitions and effects throughout
- **Fully Responsive** - Mobile-first design that works on all devices
- **Accessibility First** - WCAG compliant with keyboard navigation

---

## 📋 Prerequisites

- Node.js 16+ or higher
- npm or yarn
- MongoDB (for backend)

---

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/Dashfolio.git
cd Dashfolio
```

### 2. Frontend Setup
```bash
cd Dashfolio
npm install
```

### 3. Backend Setup
```bash
cd ../Backend
npm install
```

### 4. Environment Variables

**Backend** - Create `.env` file in `/Backend`:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dashfolio
PORT=5000
JWT_SECRET=your_jwt_secret_key
```

**Frontend** - Create `.env.local` file in `/Dashfolio`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd Backend
npm start
```
Server runs at: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd Dashfolio
npm run dev
```
Frontend runs at: http://localhost:5173

### Production Build
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
Dashfolio-Copy/
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── Server.js
│   ├── package.json
│   └── .env
│
└── Dashfolio/
    ├── src/
    │   ├── components/          # Reusable components
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── Form.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Badge.tsx
    │   │   ├── LoadingSkeleton.tsx
    │   │   └── ...
    │   │
    │   ├── hooks/              # Custom React hooks
    │   │   ├── useFetch.ts
    │   │   └── useLocalStorage.ts
    │   │
    │   ├── utils/              # Utility functions
    │   │   └── helpers.ts
    │   │
    │   ├── pages/              # Page components
    │   │   ├── Landing.tsx
    │   │   ├── Projects.tsx
    │   │   ├── Contact.tsx
    │   │   └── ...
    │   │
    │   ├── App.tsx
    │   ├── App.css              # Enhanced dashboard styles
    │   └── main.tsx
    │
    ├── public/
    ├── package.json
    └── vite.config.ts
```

---

## 🎯 Quick Start Guide

### 1. Using the Button Component
```tsx
import Button from '@/components/Button';

export function MyComponent() {
  return (
    <div>
      <Button variant="primary">Primary Button</Button>
      <Button variant="secondary" size="lg">Secondary</Button>
      <Button isLoading>Loading...</Button>
    </div>
  );
}
```

### 2. Creating a Form
```tsx
import { Form, FormField } from '@/components/Form';
import Button from '@/components/Button';
import { useState } from 'react';

export function ContactForm() {
  const [formData, setFormData] = useState({ email: '', message: '' });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit logic here
  };
  
  return (
    <Form onSubmit={handleSubmit}>
      <FormField
        label="Email"
        name="email"
        type="email"
        required
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <FormField
        label="Message"
        name="message"
        multiline
        rows={5}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
      />
      <Button type="submit" variant="primary">Send</Button>
    </Form>
  );
}
```

### 3. Fetching Data with Loading States
```tsx
import { useFetch } from '@/hooks/useFetch';
import { ProjectCardSkeleton } from '@/components/LoadingSkeleton';
import Card from '@/components/Card';

export function ProjectsList() {
  const { data: projects, loading, error } = useFetch('/api/projects');
  
  if (loading) {
    return <ProjectCardSkeleton />;
  }
  
  if (error) {
    return <p>Error loading projects</p>;
  }
  
  return (
    <div className="cards-grid">
      {projects?.map(project => (
        <Card key={project.id}>
          <div>{project.title}</div>
          <p>{project.description}</p>
        </Card>
      ))}
    </div>
  );
}
```

### 4. Using Modal Dialog
```tsx
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import { useState } from 'react';

export function DeleteConfirmation() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setIsOpen(true)} variant="danger">
        Delete
      </Button>
      
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Deletion"
        footer={
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger">Delete Permanently</Button>
          </div>
        }
      >
        <p>This action cannot be undone.</p>
      </Modal>
    </>
  );
}
```

### 5. Storing User Preferences
```tsx
import { useLocalStorage } from '@/hooks/useLocalStorage';
import Button from '@/components/Button';

export function ThemeSwitcher() {
  const [isDarkMode, setIsDarkMode] = useLocalStorage('darkMode', true);
  
  return (
    <Button 
      onClick={() => setIsDarkMode(!isDarkMode)}
      variant="ghost"
    >
      Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
    </Button>
  );
}
```

---

## 🎨 Customizing Styles

### Global Colors
Edit `src/App.css` to change the color scheme:
```css
:root {
  --primary: #4f46e5;
  --secondary: #3b82f6;
  --success: #10b981;
  /* ... */
}
```

### Component-Specific Styles
Each component has its own CSS file:
- `Button.css` - Button styling
- `Card.css` - Card styling
- `Form.css` - Form styling
- etc.

---

## 🧪 Testing Components

### Manual Testing Checklist
- [ ] Button all variants work
- [ ] Form validation displays errors
- [ ] Modal opens and closes smoothly
- [ ] Loading skeletons animate properly
- [ ] Responsive design on mobile (< 640px)
- [ ] Keyboard navigation works
- [ ] Color contrast is adequate
- [ ] Animations are smooth on slower devices

---

## 🚀 Deployment

### Frontend Deployment (Vercel)
```bash
npm install -g vercel
vercel
```

### Backend Deployment (Heroku)
```bash
heroku create your-app-name
git push heroku main
```

---

## 📚 Documentation Files

- **IMPROVEMENTS.md** - Detailed changelog and improvements
- **COMPONENT_GUIDE.md** - Complete component documentation
- **This file** - Setup and quick start guide

---

## 🐛 Troubleshooting

### "Cannot find module" Error
```bash
rm -rf node_modules package-lock.json
npm install
```

### MongoDB Connection Error
- Verify `MONGO_URI` in `.env`
- Check MongoDB is running
- Whitelist your IP in MongoDB Atlas

### Frontend Not Loading
- Check if backend is running on port 5000
- Verify `VITE_API_URL` in `.env.local`
- Clear browser cache and reload

### Animations Not Smooth
- Check if hardware acceleration is enabled
- Try disabling extensions
- Test in incognito mode

---

## 📱 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | Latest | ✅ Full |
| Firefox | Latest | ✅ Full |
| Safari | Latest | ✅ Full |
| Edge | Latest | ✅ Full |
| Mobile (iOS) | Latest | ✅ Full |
| Mobile (Android) | Latest | ✅ Full |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

MIT License - feel free to use for personal or commercial projects

---

## 🎉 Getting Started Now!

1. **Install dependencies**: `npm install` in both directories
2. **Set up .env files**: Follow the environment variables section
3. **Start backend**: `npm start` in Backend folder
4. **Start frontend**: `npm run dev` in Dashfolio folder
5. **Open browser**: Visit http://localhost:5173

Happy coding! 🚀

---

**Questions?** Check COMPONENT_GUIDE.md or IMPROVEMENTS.md

**Last Updated:** May 6, 2026  
**Version:** 2.0
