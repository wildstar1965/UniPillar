import Link from "next/link";

interface ToolCardProps {
  title: string;
  desc: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  label: string;
  href: string;
  isLocked?: boolean;
}

export default function ToolCard({
  title,
  desc,
  icon,
  iconBg,
  iconColor,
  label,
  href,
  isLocked = false,
}: ToolCardProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (isLocked) {
      e.preventDefault();
      alert("To avail this feature, you need to be a premium user");
    }
  };

  const cardContent = (
    <div className={`w-full h-full p-6 flex flex-col justify-between relative`}>
      {isLocked && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-[#D4AF37] text-[#0A0A0A] px-2 py-0.5 rounded-full border border-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] z-10">
          <span
            className="material-symbols-outlined text-[14px]"
            style={{
              fontVariationSettings: "'FILL' 1",
            }}
          >
            lock
          </span>
          <span className="font-heading text-[10px] font-bold tracking-tight uppercase">
            Premium Elite
          </span>
        </div>
      )}

      <div>
        <div
          className={`w-14 h-14 rounded-xl ${iconBg} border-2 border-transparent flex items-center justify-center mb-6 transition-all duration-300`}
        >
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: "28px",
              color: iconColor,
            }}
          >
            {icon}
          </span>
        </div>

        <h3
          className="text-xl font-bold text-[#0A0A0A] mb-3"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          {title}
        </h3>

        <p className="text-[#64748b] text-sm leading-relaxed">
          {desc}
        </p>
      </div>

      <div className="mt-8 flex justify-between items-center border-t border-dashed border-[#0A0A0A]/10 pt-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#64748b]">
          {label}
        </span>

        <span className="material-symbols-outlined text-[#0A0A0A] group-hover:translate-x-2 transition-transform">
          arrow_right_alt
        </span>
      </div>
    </div>
  );

  const cardClasses = `brutal-card block cursor-pointer group h-[240px] relative overflow-hidden transition-all duration-200 ${
    isLocked ? "!border-[#D4AF37]" : ""
  }`;

  if (isLocked) {
    return (
      <div onClick={handleClick} className={cardClasses}>
        {cardContent}
      </div>
    );
  }

  return (
    <Link href={href} className={cardClasses}>
      {cardContent}
    </Link>
  );
}