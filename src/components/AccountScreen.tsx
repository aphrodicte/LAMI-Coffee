import { ChevronRight, User, MapPin, CreditCard, Bell, HelpCircle, Settings, LogOut } from 'lucide-react';
import { Screen } from '../App';
import { BottomNav } from './BottomNav';

interface AccountScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function AccountScreen({ onNavigate }: AccountScreenProps) {
  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-amber-800 to-amber-900 px-6 pt-12 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white mb-1">Sarah Anderson</h2>
            <p className="text-amber-100">sarah.anderson@email.com</p>
            <p className="text-amber-100 text-sm">+62 812-3456-7890</p>
          </div>
        </div>
        <button className="w-full bg-amber-700 text-white py-3 rounded-xl">
          Edit Profile
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Membership */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 mb-1">LAMI Member</p>
              <p className="text-white">245 points</p>
            </div>
            <div className="text-right">
              <p className="text-amber-100 text-sm">Next Reward</p>
              <p className="text-white">55 points away</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <MenuItem
            icon={ShoppingBag}
            label="Order History"
            onClick={() => onNavigate('orders')}
          />
          <MenuItem
            icon={MapPin}
            label="Saved Addresses"
            badge="2"
          />
          <MenuItem
            icon={CreditCard}
            label="Payment Methods"
            badge="3"
          />
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <MenuItem
            icon={Bell}
            label="Notifications"
            toggle
          />
          <MenuItem
            icon={HelpCircle}
            label="Help & Support"
          />
          <MenuItem
            icon={Settings}
            label="Settings"
          />
        </div>

        <button
          onClick={() => onNavigate('login')}
          className="w-full bg-white text-red-600 py-4 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>

        <div className="text-center text-stone-500 text-sm">
          <p>LAMI Coffee v1.0.0</p>
          <p className="mt-1">Low Acid, Maximum Flavor</p>
        </div>
      </div>

      <BottomNav currentScreen="account" onNavigate={onNavigate} />
    </div>
  );
}

interface MenuItemProps {
  icon: any;
  label: string;
  badge?: string;
  toggle?: boolean;
  onClick?: () => void;
}

function MenuItem({ icon: Icon, label, badge, toggle, onClick }: MenuItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 hover:bg-stone-50 transition-colors border-b border-stone-100 last:border-0"
    >
      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
        <Icon className="w-5 h-5 text-amber-800" />
      </div>
      <span className="flex-1 text-left text-amber-900">{label}</span>
      {badge && (
        <span className="bg-amber-600 text-white px-2 py-1 rounded-full text-xs">
          {badge}
        </span>
      )}
      {toggle ? (
        <div className="w-12 h-6 bg-amber-600 rounded-full relative">
          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
        </div>
      ) : (
        <ChevronRight className="w-5 h-5 text-stone-400" />
      )}
    </button>
  );
}

function ShoppingBag(props: any) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  );
}
