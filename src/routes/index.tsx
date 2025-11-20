import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Code2, Palette } from 'lucide-react';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  const pages = [
    {
      name: 'Admin Events',
      path: '/admin-events',
      description: 'Manage school events with hover-to-expand details',
      icon: Palette,
    },
    {
      name: 'Example 2',
      path: '/example-2',
      description: 'Another blank canvas for testing components',
      icon: Code2,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Tailwind CSS UI Testbed
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Welcome to your UI practice environment. Select a page below to start building with Tailwind CSS.
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {pages.map((page) => {
            const Icon = page.icon;
            return (
              <Link
                key={page.path}
                to={page.path}
                className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 p-6 border border-gray-200 hover:border-indigo-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition-colors">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {page.name}
                </h2>
                <p className="text-gray-600 text-sm">{page.description}</p>
              </Link>
            );
          })}
        </div>

        {/* Instructions Card */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-semibold text-sm">i</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                How to add new pages
              </h3>
              <ol className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-indigo-600 mt-0.5">1.</span>
                  <span>Create a new file in <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">src/routes/</code> (e.g., <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">my-page.tsx</code>)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-indigo-600 mt-0.5">2.</span>
                  <span>Copy the template from <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">admin-events.tsx</code> or see <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">HOW_TO_ADD_PAGES.md</code></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-indigo-600 mt-0.5">3.</span>
                  <span>Add your page to the <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">pages</code> array above (line 10)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-indigo-600 mt-0.5">4.</span>
                  <span>Start building your UI with Tailwind CSS!</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
