export default function LiveUpdates() {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3
          className="text-xl font-bold flex items-center gap-2 text-[#0A0A0A]"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse"
            style={{ boxShadow: '0 0 8px #10B981' }}
          />
          Live Updates
        </h3>
      </div>

      <div className="space-y-6">

        <article className="group border-b border-black/5 pb-6">
          <p className="text-[10px] text-[#10B981] tracking-[2px] uppercase font-bold mb-2">
            JUNE 2026
          </p>
          <h4
            className="text-base font-bold leading-tight group-hover:text-[#10B981] transition-colors mb-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            JoSAA 2026 Registration Begins June 2
          </h4>
          <p className="text-[#64748b] text-xs leading-relaxed">
            Registration and choice filling for IITs, NITs, IIITs and GFTIs starts on June 2. Students should prepare documents and finalize preference lists before locking choices.
          </p>
        </article>

        <article className="group border-b border-black/5 pb-6">
          <p className="text-[10px] text-[#10B981] tracking-[2px] uppercase font-bold mb-2">
            OFFICIAL UPDATE
          </p>
          <h4
            className="text-base font-bold leading-tight group-hover:text-[#10B981] transition-colors mb-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Revised 2026 Seat Matrix Released
          </h4>
          <p className="text-[#64748b] text-xs leading-relaxed">
            Participating IITs, NITs, IIITs and GFTIs have published the latest seat matrix. Students are advised to review newly added programs and seat changes before choice filling.
          </p>
        </article>

        <article className="group border-b border-black/5 pb-6">
          <p className="text-[10px] text-[#10B981] tracking-[2px] uppercase font-bold mb-2">
            IMPORTANT
          </p>
          <h4
            className="text-base font-bold leading-tight group-hover:text-[#10B981] transition-colors mb-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Mock Allotments Will Help Refine Choices
          </h4>
          <p className="text-[#64748b] text-xs leading-relaxed">
            JoSAA will publish mock allotments before Round 1. Students should use these results to reorder preferences and improve admission chances.
          </p>
        </article>

        <article className="group border-b border-black/5 pb-6">
          <p className="text-[10px] text-[#10B981] tracking-[2px] uppercase font-bold mb-2">
            CSAB 2026
          </p>
          <h4
            className="text-base font-bold leading-tight group-hover:text-[#10B981] transition-colors mb-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            CSAB Special Rounds Expected After JoSAA
          </h4>
          <p className="text-[#64748b] text-xs leading-relaxed">
            Vacant seats in NITs, IIITs and GFTIs will be filled through CSAB Special Rounds after JoSAA concludes. Many branches witness significant cutoff drops during these rounds.
          </p>
        </article>

        <article className="group border-b border-black/5 pb-6">
          <p className="text-[10px] text-[#10B981] tracking-[2px] uppercase font-bold mb-2">
            COUNSELLING TIP
          </p>
          <h4
            className="text-base font-bold leading-tight group-hover:text-[#10B981] transition-colors mb-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Keep Dream, Target & Safe Choices
          </h4>
          <p className="text-[#64748b] text-xs leading-relaxed">
            A strong preference order should include ambitious options, realistic targets and safe colleges. Never fill choices solely based on last year's closing ranks.
          </p>
        </article>

      </div>




    </div>
  );
}