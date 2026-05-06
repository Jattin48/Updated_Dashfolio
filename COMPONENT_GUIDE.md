# Component Style Guide & Documentation

## Introduction
This guide provides detailed documentation for all new components, hooks, and utilities added to Dashfolio v2.0.

---

## 🎨 Design Tokens

### Colors
```
Primary Gradient: #4f46e5 → #3b82f6
Success: #10b981
Warning: #f59e0b
Danger: #ef4444
Info: #06b6d4
Dark Background: #0f172a
Card Background: rgba(79, 70, 229, 0.08)
```

### Typography
```
Font Family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI'
H1: 48px, weight 800
H2: 28px, weight 800
H3: 18px, weight 700
Body: 14px, weight 400
Caption: 12px, weight 500
```

### Spacing
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
```

---

## 📦 Components

### Button Component

**Import:**
```tsx
import Button from '@/components/Button';
```

**Basic Usage:**
```tsx
<Button>Click Me</Button>
```

**Props:**
```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}
```

**Examples:**
```tsx
// Primary button
<Button variant="primary" size="lg">
  Explore
</Button>

// Danger button with loading state
<Button variant="danger" isLoading>
  Deleting...
</Button>

// Outline button
<Button variant="outline" fullWidth>
  Cancel
</Button>

// Ghost button
<Button variant="ghost" size="sm">
  Learn More
</Button>
```

---

### Card Component

**Import:**
```tsx
import Card, { CardHeader, CardBody, CardFooter } from '@/components/Card';
```

**Basic Usage:**
```tsx
<Card>
  <CardHeader title="Project Title" subtitle="Full Stack" icon="💻" />
  <CardBody>
    Your card content here
  </CardBody>
  <CardFooter>
    <Button>View</Button>
  </CardFooter>
</Card>
```

**Props:**
```tsx
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}
```

**Examples:**
```tsx
// Simple card
<Card>
  <CardBody>Simple content</CardBody>
</Card>

// Interactive card
<Card hoverable onClick={() => navigate('/projects')}>
  <CardHeader title="My Projects" icon="📁" />
  <CardBody>Click to explore</CardBody>
</Card>

// Card with custom styling
<Card className="custom-shadow">
  <CardHeader title="Custom Card" />
  <CardBody>Content</CardBody>
</Card>
```

---

### Badge Component

**Import:**
```tsx
import Badge from '@/components/Badge';
```

**Basic Usage:**
```tsx
<Badge>React</Badge>
```

**Props:**
```tsx
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  className?: string;
}
```

**Examples:**
```tsx
// Tech stack badges
<Badge variant="primary">TypeScript</Badge>
<Badge variant="success">React</Badge>
<Badge variant="info">Node.js</Badge>

// With icons
<Badge variant="success" icon="✓">
  Verified
</Badge>

// Different sizes
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>

// Badge group
<div className="badge-group">
  <Badge variant="primary">React</Badge>
  <Badge variant="primary">TypeScript</Badge>
  <Badge variant="primary">Vite</Badge>
</div>
```

---

### Form Component

**Import:**
```tsx
import { Form, FormField, FormGroup, FormMessage } from '@/components/Form';
```

**Basic Usage:**
```tsx
const [formData, setFormData] = useState({ email: '', message: '' });
const [message, setMessage] = useState(null);

const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
  e.preventDefault();
  // Submit logic
  setMessage({ type: 'success', text: 'Message sent!' });
};

<Form onSubmit={handleSubmit}>
  <FormField
    label="Email Address"
    name="email"
    type="email"
    placeholder="your@email.com"
    required
    value={formData.email}
    onChange={handleChange}
    error={errors.email}
  />
  
  <FormField
    label="Message"
    name="message"
    multiline
    rows={5}
    placeholder="Your message..."
    value={formData.message}
    onChange={handleChange}
  />
  
  {message && <FormMessage type={message.type} message={message.text} />}
  
  <Button variant="primary" type="submit">Send</Button>
</Form>
```

**Form Group:**
```tsx
<Form onSubmit={handleSubmit}>
  <FormGroup>
    <FormField label="First Name" name="firstName" />
    <FormField label="Last Name" name="lastName" />
  </FormGroup>
  
  <Button type="submit">Submit</Button>
</Form>
```

---

### Modal Component

**Import:**
```tsx
import Modal from '@/components/Modal';
```

**Basic Usage:**
```tsx
const [isOpen, setIsOpen] = useState(false);

<>
  <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
  
  <Modal
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title="Confirm Action"
  >
    <p>Are you sure you want to proceed?</p>
  </Modal>
</>
```

**With Footer:**
```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Delete Project"
  size="md"
  footer={
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button variant="outline" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button variant="danger" onClick={handleDelete}>
        Delete
      </Button>
    </div>
  }
>
  <p>This action cannot be undone.</p>
</Modal>
```

---

### Loading Skeleton

**Import:**
```tsx
import {
  CardSkeleton,
  ProjectCardSkeleton,
  TextSkeleton,
  HeaderSkeleton
} from '@/components/LoadingSkeleton';
```

**Basic Usage:**
```tsx
import { useFetch } from '@/hooks/useFetch';
import { ProjectCardSkeleton } from '@/components/LoadingSkeleton';

export function ProjectList() {
  const { data: projects, loading } = useFetch('/api/projects');
  
  return (
    <div className="skeleton-grid">
      {loading ? (
        <>
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
        </>
      ) : (
        projects?.map(p => <ProjectCard key={p.id} {...p} />)
      )}
    </div>
  );
}
```

---

## 🎣 Custom Hooks

### useLocalStorage

**Import:**
```tsx
import { useLocalStorage } from '@/hooks/useLocalStorage';
```

**Usage:**
```tsx
export function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  
  return (
    <Button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
    </Button>
  );
}
```

**Features:**
- Automatic JSON serialization
- Type-safe
- Error handling
- Persistent across sessions

---

### useFetch

**Import:**
```tsx
import { useFetch } from '@/hooks/useFetch';
```

**Usage:**
```tsx
export function ProjectList() {
  const { data: projects, loading, error } = useFetch('/api/projects');
  
  if (loading) return <ProjectCardSkeleton />;
  if (error) return <p>Error: {error.message}</p>;
  
  return projects.map(p => <ProjectCard key={p.id} {...p} />);
}
```

**Features:**
- Automatic loading states
- Error handling
- Cleanup on unmount
- Supports fetch options

---

## 🛠️ Utility Functions

**Import:**
```tsx
import {
  formatDate,
  truncateText,
  isValidEmail,
  debounce,
  copyToClipboard,
  generateId
} from '@/utils/helpers';
```

**Examples:**

```tsx
// Date formatting
formatDate(new Date(), 'short'); // 'May 6, 2026'
formatDate(new Date(), 'long');  // 'May 6, 2026 2:30 PM'

// Text operations
truncateText('Long text...', 10); // 'Long text...'
isValidEmail('user@example.com'); // true

// Debounced search
const handleSearch = debounce((query) => {
  fetchProjects(query);
}, 300);

// Clipboard
copyToClipboard('Text to copy').then(success => {
  if (success) console.log('Copied!');
});

// ID generation
const id = generateId('project-'); // 'project-1234567890_abc123def'

// Array utilities
sortBy(items, 'name', 'asc');
groupBy(items, 'category');
flatten([[1, 2], [3, 4]]); // [1, 2, 3, 4]
```

---

## 📐 Responsive Design

All components are fully responsive with breakpoints:
```
Mobile: < 640px
Tablet: 640px - 1024px
Desktop: > 1024px
```

Example:
```tsx
<div className="projects-grid">
  {/* Automatically adjusts from 1 column on mobile to 3 columns on desktop */}
</div>
```

---

## 🌐 Accessibility

All components include:
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Color contrast compliance
- ✅ Semantic HTML
- ✅ Focus indicators

Example:
```tsx
<Button aria-label="Close navigation menu" onClick={closeMenu}>
  ✕
</Button>
```

---

## 🚀 Performance Tips

1. **Use Skeletons for Loading States**
   ```tsx
   {loading ? <ProjectCardSkeleton /> : <ProjectCard {...project} />}
   ```

2. **Debounce Search/Filter**
   ```tsx
   const handleSearch = debounce((query) => setQuery(query), 300);
   ```

3. **Lazy Load Images**
   ```tsx
   <img src={url} loading="lazy" alt="description" />
   ```

4. **Memoize Expensive Components**
   ```tsx
   export const ProjectCard = React.memo(({ project }) => {...});
   ```

---

## 📝 Best Practices

1. Always use TypeScript for type safety
2. Keep components focused and single-responsibility
3. Use semantic HTML elements
4. Test accessibility with keyboard navigation
5. Provide loading and error states
6. Use utility functions for common operations
7. Maintain consistent spacing and sizing
8. Document complex components

---

## 🎯 Common Patterns

### Form Submission
```tsx
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError(null);
  
  try {
    await submitForm(formData);
    // Success handling
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

### Data Loading
```tsx
const { data, loading, error } = useFetch(url);

if (loading) return <Skeleton />;
if (error) return <ErrorMessage />;
return <Content data={data} />;
```

### Modal Confirmation
```tsx
const [isOpen, setIsOpen] = useState(false);

const handleDelete = async () => {
  await deleteItem(id);
  setIsOpen(false);
};
```

---

## 📞 Support

For issues or questions about components, refer to:
- Component files in `src/components/`
- Hook files in `src/hooks/`
- Utility functions in `src/utils/`

---

**Last Updated:** May 6, 2026  
**Version:** 2.0
