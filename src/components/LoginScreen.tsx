import { Coffee } from 'lucide-react';
import { Screen } from '../App';

interface LoginScreenProps {
  onNavigate: (screen: Screen) => void;
  onLogin: () => void;
}

export function LoginScreen({ onNavigate, onLogin }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-100 p-6 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="bg-amber-800 w-20 h-20 rounded-3xl flex items-center justify-center mb-4 shadow-lg">
          <Coffee className="w-10 h-10 text-amber-50" strokeWidth={2} />
        </div>
        <h1 className="text-amber-900 mb-2">LAMI Coffee</h1>
        <p className="text-amber-700 mb-12">Low Acid, Maximum Flavor</p>

        <div className="w-full space-y-4">
          <div>
            <label className="block text-amber-900 mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-2xl bg-white border border-amber-200 focus:outline-none focus:border-amber-600"
            />
          </div>

          <div>
            <label className="block text-amber-900 mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-2xl bg-white border border-amber-200 focus:outline-none focus:border-amber-600"
            />
          </div>

          <div className="text-right">
            <button className="text-amber-700">Forgot Password?</button>
          </div>

          <button
            onClick={onLogin}
            className="w-full bg-amber-800 text-white py-4 rounded-2xl shadow-lg hover:bg-amber-900 transition-colors"
          >
            Login
          </button>

          <div className="text-center pt-4">
            <span className="text-stone-600">Don't have an account? </span>
            <button
              onClick={() => onNavigate('register')}
              className="text-amber-800"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
