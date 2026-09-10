"use client";
import ToolCard from "./ToolCard";

const tools = [
  {
    title: "College Predictor",
    desc: "Predict IIT/NIT/IIIT seats based on JEE ranks and JoSAA cutoffs.",
    icon: "analytics",
    iconBg: "bg-[#10B981]/10",
    iconColor: "#10B981",
    label: "Launch Tool",
    href: "/predictor",
    premium: true,
  },
  {
    title: "AI Preference Generator",
    desc: "Intelligent choice-filling assistant to optimize your branch and college preferences.",
    icon: "auto_fix_high",
    iconBg: "bg-blue-50",
    iconColor: "#2563EB",
    label: "Access Tool",
    href: "/preferences",
    premium: true,
  },
  {
    title: "Seat Matrix",
    desc: "Live seat availability data for all participating JoSAA institutes and branches.",
    icon: "table_chart",
    iconBg: "bg-emerald-50",
    iconColor: "#059669",
    label: "View Matrix",
    href: "/seat-matrix",
    premium: false,
  },
  {
    title: "Fees Calculator",
    desc: "Compare ROI forecasting, tuition fee waivers, and hostel expenses.",
    icon: "payments",
    iconBg: "bg-orange-50",
    iconColor: "#EA580C",
    label: "Calculate ROI",
    href: "/fees-calculator",
    premium: false,
  },
  {
    title: "Mentor Insights",
    desc: "Exclusive placement trends and campus culture data from IIT alumni.",
    icon: "psychology",
    iconBg: "bg-purple-50",
    iconColor: "#9333EA",
    label: "Read Reports",
    href: "/mentor-insights",
    premium: true,
  },
];

interface ToolboxGridProps {
  isPremium: boolean;
}

export default function ToolboxGrid({ isPremium }: ToolboxGridProps) {

  return (
    <section>
      <h3
        className="text-lg font-bold mb-5 flex items-center gap-2"
        style={{ fontFamily: "Space Grotesk, sans-serif" }}
      >
        <span className="w-7 h-7 rounded-lg bg-[#0A0A0A] text-white flex items-center justify-center">
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "14px" }}
          >
            grid_view
          </span>
        </span>
        Counselor&apos;s Toolbox
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {tools.map((tool) => {
          const isLocked = tool.premium && !isPremium;
          return <ToolCard key={tool.title} {...tool} isLocked={isLocked} />;
        })}
      </div>
    </section>
  );
}