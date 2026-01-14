import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Welcome to Task Manager
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            A modern, scalable web application with secure authentication and intuitive task management
          </p>
          
          <div className="flex justify-center space-x-4 mb-16">
            <Link
              href="/signup"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-lg"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 bg-gray-800 text-blue-400 border-2 border-blue-600 rounded-lg hover:bg-gray-700 font-medium text-lg"
            >
              Login
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
              <div className="text-blue-400 text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2 text-white">Secure Authentication</h3>
              <p className="text-gray-300">
                JWT-based authentication with bcrypt password hashing for maximum security
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
              <div className="text-blue-400 text-4xl mb-4">📝</div>
              <h3 className="text-xl font-semibold mb-2 text-white">Task Management</h3>
              <p className="text-gray-300">
                Create, read, update, and delete tasks with filtering and search capabilities
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
              <div className="text-blue-400 text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2 text-white">Modern Stack</h3>
              <p className="text-gray-300">
                Built with Next.js, FastAPI, and SQLModel for optimal performance
              </p>
            </div>
          </div>

          <div className="mt-16 bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-white">Features</h2>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span className="text-gray-300">User registration and login with validation</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span className="text-gray-300">Protected routes and dashboard</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span className="text-gray-300">Full CRUD operations on tasks</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span className="text-gray-300">Search and filter functionality</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span className="text-gray-300">Responsive design with Tailwind CSS</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span className="text-gray-300">RESTful API with FastAPI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

