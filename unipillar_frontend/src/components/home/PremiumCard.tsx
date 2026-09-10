'use client';

import Link from 'next/link';

interface PremiumCardProps {
  isPremium: boolean;
}

export default function PremiumCard({ isPremium }: PremiumCardProps) {
  if (isPremium) {
    return null;
  }

  return (
    <Link href="/premium" className="block">
      <div className="brutal-card bg-white relative group overflow-hidden border-2 border-[#0A0A0A] cursor-pointer transition-transform hover:-translate-y-1">

        {/* Most Popular Badge */}
        <div
          className="absolute top-0 right-0 bg-[#D4AF37] text-[#0A0A0A] font-bold px-4 py-1.5 border-2 border-[#0A0A0A] border-t-0 border-r-0 rounded-bl-xl text-[10px] z-10 tracking-widest uppercase"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Most Popular
        </div>

        <div className="p-6 md:p-8 flex flex-col lg:flex-row items-center gap-6">

          {/* Premium Icon */}
          <div className="w-16 h-16 bg-[#10B981]/10 border-2 border-[#10B981]/20 rounded-2xl flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[#10B981]"
              style={{ fontSize: '36px' }}
            >
              workspace_premium
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <h3
              className="text-xl md:text-2xl font-bold mb-2 text-[#0A0A0A]"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              UniPillar Elite Package
            </h3>

            <p className="text-[#64748b] text-sm leading-relaxed">
              Unlock advanced analytics, personalized counselling,
              direct choice-filling support, premium tools, and priority
              mentor access throughout your admission journey.
            </p>
          </div>

          {/* Pricing Card */}
          <div className="flex flex-col items-center gap-3 bg-[#F8FAFC] px-6 py-5 rounded-xl border border-[#E2E8F0] shrink-0 min-w-[180px]">

            <div className="text-center">
              <div className="text-3xl font-bold text-[#0A0A0A]">
                ₹599
              </div>

              <div className="text-xs text-[#64748b] uppercase tracking-wide">
                For whole counselling process  
              </div>
            </div>

            <button
              type="button"
              className="brutal-button w-full text-sm"
            >
              Upgrade Now
            </button>
          </div>

        </div>
      </div>
    </Link>
  );
}