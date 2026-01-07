import { ChevronLeft } from 'lucide-react';
import { Screen } from '../App';

interface RegisterScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function RegisterScreen({ onNavigate }: RegisterScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-100 p-6">
      <button
        onClick={() => onNavigate('login')}
        className="mb-8 text-amber-900"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <h1 className="text-amber-900 mb-2">Create Account</h1>
      <p className="text-amber-700 mb-8">Join LAMI Coffee family</p>

      <div className="space-y-4">
        <div>
          <label className="block text-amber-900 mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-2xl bg-white border border-amber-200 focus:outline-none focus:border-amber-600"
          />
        </div>

        <div>
          <label className="block text-amber-900 mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-2xl bg-white border border-amber-200 focus:outline-none focus:border-amber-600"
          />
        </div>

        <div>
          <label className="block text-amber-900 mb-2">Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone"
            className="w-full px-4 py-3 rounded-2xl bg-white border border-amber-200 focus:outline-none focus:border-amber-600"
          />
        </div>

        <div>
          <label className="block text-amber-900 mb-2">Password</label>
          <input
            type="password"
            placeholder="Create a password"
            className="w-full px-4 py-3 rounded-2xl bg-white border border-amber-200 focus:outline-none focus:border-amber-600"
          />
        </div>

        <div>
          <label className="block text-amber-900 mb-2">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            className="w-full px-4 py-3 rounded-2xl bg-white border border-amber-200 focus:outline-none focus:border-amber-600"
          />
        </div>

        <button
          onClick={() => onNavigate('login')}
          className="w-full bg-amber-800 text-white py-4 rounded-2xl shadow-lg hover:bg-amber-900 transition-colors mt-6"
        >
          Register
        </button>
      </div>
    </div>
  );
}
