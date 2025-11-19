import { createFileRoute, Link } from '@tanstack/react-router';
import { Home } from 'lucide-react';

export const Route = createFileRoute('/example-2')({
  component: Example2,
});

function Example2() {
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
            <h1 className="text-lg font-semibold text-gray-900">Example 2</h1>
          </div>
        </div>
      </nav>

      {/* Main Content Area - Start building here! */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <div className="max-w-md mx-auto">
            <div className="text-6xl mb-4">✨</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Another Blank Canvas
            </h2>
            <p className="text-gray-600 mb-6">
              Build your UI components here. The sky's the limit!
            </p>
            <div className="bg-white rounded-lg p-4 text-left">
              <p className="text-sm text-gray-600 font-mono">
                Edit <span className="text-indigo-600">src/routes/example-2.tsx</span> to get started
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
