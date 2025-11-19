# How to Add New Pages to Your Tailwind CSS Testbed

This guide shows you how to add new pages to practice building UI with Tailwind CSS.

## Quick Start (3 Steps)

### 1. Create a New Route File

Create a new file in `src/routes/` with your desired route name:

```bash
# Example: src/routes/my-new-page.tsx
```

**File naming convention:**
- `my-page.tsx` → Route: `/my-page`
- `about.tsx` → Route: `/about`
- `contact.tsx` → Route: `/contact`

### 2. Copy This Template

```tsx
import { createFileRoute, Link } from '@tanstack/react-router';
import { Home } from 'lucide-react';

export const Route = createFileRoute('/my-new-page')({
  component: MyNewPage,
});

function MyNewPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">My New Page</h1>
          </div>
        </div>
      </nav>

      {/* Main Content Area - Start building here! */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Your Tailwind CSS UI goes here */}
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Start Building
          </h2>
          <p className="text-gray-600">
            Replace this content with your Tailwind CSS components.
          </p>
        </div>
      </main>
    </div>
  );
}
```

**Important:** Update these in your template:
- Line 3: Change `/my-new-page` to match your file name (without `.tsx`)
- Line 4: Change `MyNewPage` to your component name (PascalCase)
- Line 7: Change `MyNewPage` function name to match line 4
- Line 21: Change the page title text

### 3. Add to Homepage Navigation

Edit [src/routes/index.tsx](src/routes/index.tsx):

Find the `pages` array (around line 10) and add your new page:

```tsx
const pages = [
  {
    name: 'Example 1',
    path: '/example-1',
    description: 'A blank page template ready for your UI experiments',
    icon: Palette,
  },
  {
    name: 'Example 2',
    path: '/example-2',
    description: 'Another blank canvas for testing components',
    icon: Code2,
  },
  // Add your new page here:
  {
    name: 'My New Page',              // Display name on homepage
    path: '/my-new-page',             // Must match your route
    description: 'Description here',   // Short description
    icon: Palette,                     // Icon (import from lucide-react)
  },
];
```

## That's It!

The TanStack Router plugin will automatically:
- ✅ Generate the route tree
- ✅ Update TypeScript types
- ✅ Enable hot module replacement (HMR)

Just save your files and navigate to your new page!

## Advanced: Nested Routes

For nested routes like `/blog/post-1`, create:

```
src/routes/
  blog/
    index.tsx        → /blog
    post-1.tsx       → /blog/post-1
    post-2.tsx       → /blog/post-2
```

## Available Icons

The project includes [Lucide React](https://lucide.dev/icons) icons. Some popular choices:

```tsx
import {
  Palette,      // Art/Design
  Code2,        // Code
  Layout,       // Layout
  Sparkles,     // Magic/New
  Rocket,       // Launch/Fast
  Heart,        // Favorite
  Settings,     // Settings
  User,         // User/Profile
  Mail,         // Contact/Email
  Home,         // Home
} from 'lucide-react';
```

## Tips

1. **Use Tailwind IntelliSense**: Install the "Tailwind CSS IntelliSense" VSCode extension for autocomplete
2. **Reference Tailwind Docs**: https://tailwindcss.com/docs
3. **Hot Reload**: Changes appear instantly in your browser
4. **DevTools**: Open the TanStack Router DevTools (bottom right) to inspect routes
5. **Keep it Simple**: Start with basic layouts and gradually add complexity

## Example Component Ideas

- Login/Signup forms
- Dashboard layouts
- Card grids (products, users, posts)
- Navigation bars and headers
- Sidebar layouts
- Modal dialogs
- Pricing tables
- Hero sections
- Footer components
- Alert/Notification components

Happy building! 🎨
