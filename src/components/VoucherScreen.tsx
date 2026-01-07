import { ChevronLeft, Ticket, Copy, Check } from 'lucide-react';
import { Screen } from '../App';
import { BottomNav } from './BottomNav';
import { useState } from 'react';

interface VoucherScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function VoucherScreen({ onNavigate }: VoucherScreenProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const vouchers = [
    {
      code: 'NEWUSER30',
      title: '30% OFF First Order',
      description: 'For new users only. Max discount Rp 15.000',
      discount: 'Rp 15.000',
      validUntil: '31 Dec 2025',
      isActive: true
    },
    {
      code: 'LOWACID20',
      title: '20% OFF Low Acid Series',
      description: 'Special discount for all low acid coffee',
      discount: 'Rp 10.000',
      validUntil: '28 Feb 2025',
      isActive: true
    },
    {
      code: 'FREESHIP',
      title: 'Free Delivery',
      description: 'No delivery fee for orders above Rp 50.000',
      discount: 'Rp 5.000',
      validUntil: '15 Jan 2025',
      isActive: true
    },
    {
      code: 'WEEKEND25',
      title: '25% Weekend Special',
      description: 'Valid only on Saturday & Sunday',
      discount: 'Rp 12.500',
      validUntil: '31 Jan 2025',
      isActive: false
    }
  ];

  const handleCopy = (code: string) => {
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Header */}
      <div className="bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('home')}>
            <ChevronLeft className="w-6 h-6 text-amber-900" />
          </button>
          <h2 className="text-amber-900">Vouchers & Promos</h2>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Redeem Code */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-amber-900 mb-3">Have a voucher code?</p>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter code"
              className="flex-1 px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-amber-600"
            />
            <button className="px-6 py-3 bg-amber-800 text-white rounded-xl">
              Apply
            </button>
          </div>
        </div>

        {/* Active Vouchers */}
        <div>
          <p className="text-amber-900 mb-3">Available Vouchers</p>
          <div className="space-y-3">
            {vouchers.filter(v => v.isActive).map((voucher) => (
              <div key={voucher.code} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Ticket className="w-5 h-5 text-amber-100" />
                        <p className="text-white">{voucher.title}</p>
                      </div>
                      <p className="text-amber-100 text-sm">{voucher.description}</p>
                    </div>
                    <div className="bg-amber-500 px-3 py-1 rounded-lg">
                      <p className="text-white text-sm">{voucher.discount}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-white border-t-2 border-dashed border-amber-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-stone-500 text-sm">Valid until {voucher.validUntil}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-amber-800">{voucher.code}</p>
                        <button
                          onClick={() => handleCopy(voucher.code)}
                          className="text-amber-700"
                        >
                          {copiedCode === voucher.code ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-amber-100 text-amber-800 rounded-lg">
                      Use Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Vouchers */}
        <div>
          <p className="text-amber-900 mb-3">Coming Soon</p>
          <div className="space-y-3">
            {vouchers.filter(v => !v.isActive).map((voucher) => (
              <div key={voucher.code} className="bg-white rounded-2xl overflow-hidden shadow-sm opacity-60">
                <div className="bg-gradient-to-r from-stone-400 to-stone-500 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Ticket className="w-5 h-5 text-stone-100" />
                        <p className="text-white">{voucher.title}</p>
                      </div>
                      <p className="text-stone-100 text-sm">{voucher.description}</p>
                    </div>
                    <div className="bg-stone-600 px-3 py-1 rounded-lg">
                      <p className="text-white text-sm">{voucher.discount}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-white border-t-2 border-dashed border-stone-200">
                  <p className="text-stone-500 text-sm">Available from {voucher.validUntil}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav currentScreen="voucher" onNavigate={onNavigate} />
    </div>
  );
}
