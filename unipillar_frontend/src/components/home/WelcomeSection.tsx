interface WelcomeSectionProps {
  userName: string;
  isPremium: boolean;
}

export default function WelcomeSection({ userName, isPremium }: WelcomeSectionProps) {

  return (
    <section>
      <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight text-[#0A0A0A]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
        Welcome back, {userName}.
      </h2>
      <div className="mt-3 flex items-center gap-2">
        <span className={`inline-block w-2 h-2 rounded-full ${isPremium ? 'bg-[#D4AF37]' : 'bg-[#10B981]'} animate-pulse`} />
        <p className="text-[#64748b] text-sm font-medium">
          Your JoSAA counseling journey is currently in the{" "}
          <span className="text-[#0A0A0A] font-bold">
            {isPremium ? "Premium Tier" : "Free Tier"}
          </span>.
        </p>
      </div>
    </section>
  );
}