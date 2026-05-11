import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome 👋
        </h1>
        <p className="text-gray-600 mb-6">
          React + TypeScript + Tailwind CSS v4
        </p>
        <div className="border-t pt-4 text-sm text-gray-500">
          Zero config, just @import
        </div>
      </div>
    </div>
  );
}

export default App;