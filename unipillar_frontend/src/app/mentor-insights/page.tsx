"use client";

interface Mentor {
  initials: string;
  name: string;
  college: string;
  mainsRank: string;
  advRank: string;
  color: "blue" | "green" | "amber" | "purple" | "teal";
}

const MENTORS: Mentor[] = [
  {
    initials: "VK",
    name: "Vadavelli Kamali Harshitha",
    college: "IIT Patna",
    mainsRank: "2,17,550",
    advRank: "31,596",
    color: "blue",
  },
  {
    initials: "JA",
    name: "Joginapally Aman Rao",
    college: "IIT Patna",
    mainsRank: "4,207",
    advRank: "6,356",
    color: "green",
  },
  {
    initials: "KT",
    name: "Krishna Teja Degala",
    college: "IIT Patna",
    mainsRank: "4,343",
    advRank: "7,515",
    color: "amber",
  },
  {
    initials: "NS",
    name: "N. Sai Ganesh",
    college: "IIT Patna",
    mainsRank: "23,436",
    advRank: "15,645",
    color: "purple",
  },
  {
    initials: "KD",
    name: "Kadiyam Deno Siva Subrahmanya Srinivas",
    college: "IIT Kharagpur",
    mainsRank: "8,756",
    advRank: "6,809",
    color: "teal",
  },
];

const AVATAR_STYLES: Record<Mentor["color"], React.CSSProperties> = {
  blue:   { background: "#E6F1FB", color: "#0C447C" },
  green:  { background: "#EAF3DE", color: "#27500A" },
  amber:  { background: "#FAEEDA", color: "#633806" },
  purple: { background: "#EEEDFE", color: "#3C3489" },
  teal:   { background: "#E1F5EE", color: "#085041" },
};

export default function MentorInsightsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Serif+Display&display=swap');

          .mi * { box-sizing: border-box; margin: 0; padding: 0; }

          .mi {
            font-family: 'DM Sans', sans-serif;
            color: #111827;
            background: #F8F7F4;
            min-height: 100vh;
          }

          /* ── Hero ── */
          .mi-hero {
            padding: 2.75rem 2.5rem 2.25rem;
            border-bottom: 1px solid #E5E3DD;
            background: #fff;
          }
          .mi-chip {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: .06em;
            text-transform: uppercase;
            padding: 4px 12px;
            border-radius: 20px;
            background: #ECFDF5;
            color: #065F46;
            border: 1px solid #A7F3D0;
            margin-bottom: 1.1rem;
          }
          .mi-chip svg { width: 13px; height: 13px; }
          .mi-hero h1 {
            font-family: 'DM Serif Display', serif;
            font-size: 34px;
            font-weight: 400;
            line-height: 1.15;
            margin-bottom: .5rem;
            color: #0D0D0D;
          }
          .mi-hero p {
            font-size: 14px;
            color: #6B7280;
            line-height: 1.75;
            max-width: 500px;
          }

          /* ── Notice ── */
          .mi-notice {
            margin: 1.5rem 2.5rem;
            border: 1px solid #FDE68A;
            border-radius: 12px;
            overflow: hidden;
            background: #fff;
          }
          .mi-notice-hd {
            background: #FFFBEB;
            border-bottom: 1px solid #FDE68A;
            padding: .7rem 1.25rem;
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .mi-notice-hd svg { width: 16px; height: 16px; color: #92400E; flex-shrink: 0; }
          .mi-notice-hd span {
            font-size: 11.5px;
            font-weight: 600;
            color: #92400E;
            letter-spacing: .05em;
            text-transform: uppercase;
          }
          .mi-notice-bd { padding: 1.25rem 1.5rem 1.5rem; }
          .mi-notice-bd > p {
            font-size: 13.5px;
            color: #4B5563;
            line-height: 1.75;
            margin-bottom: 1rem;
          }
          .mi-notice-bd strong { color: #111827; font-weight: 600; }
          .mi-steps {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }
          .mi-step {
            background: #F9F8F5;
            border: 1px solid #E5E3DD;
            border-radius: 10px;
            padding: .85rem 1rem;
            display: flex;
            gap: 10px;
            align-items: flex-start;
          }
          .mi-step-num {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: #fff;
            border: 1px solid #D1D5DB;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            font-weight: 600;
            color: #374151;
            flex-shrink: 0;
          }
          .mi-step p {
            font-size: 12.5px;
            color: #4B5563;
            line-height: 1.65;
          }
          .mi-step strong { color: #111827; font-weight: 600; }

          /* ── Divider ── */
          .mi-divider {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 0 2.5rem 1.25rem;
          }
          .mi-divider-line { flex: 1; height: 1px; background: #E5E3DD; }
          .mi-divider-label {
            font-size: 11px;
            font-weight: 600;
            letter-spacing: .08em;
            text-transform: uppercase;
            color: #9CA3AF;
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 5px;
          }
          .mi-divider-label svg { width: 14px; height: 14px; }

          /* ── Mentor Grid ── */
          .mi-grid {
            padding: 0 2.5rem;
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(205px, 1fr));
            gap: 10px;
          }

          .mi-card {
            background: #fff;
            border: 1px solid #E5E3DD;
            border-radius: 12px;
            padding: 1.1rem 1.15rem;
            display: flex;
            flex-direction: column;
            gap: .75rem;
            transition: border-color .15s, box-shadow .15s;
          }
          .mi-card:hover {
            border-color: #C9C7C0;
            box-shadow: 0 2px 10px rgba(0,0,0,.05);
          }
          .mi-card-top { display: flex; align-items: center; gap: 11px; }
          .mi-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 13px;
            font-weight: 600;
            flex-shrink: 0;
          }
          .mi-card-name {
            font-size: 13px;
            font-weight: 600;
            line-height: 1.35;
            color: #111827;
          }
          .mi-card-college {
            font-size: 11.5px;
            color: #6B7280;
            margin-top: 2px;
            font-weight: 500;
          }
          .mi-sep { height: 1px; background: #F3F3F0; }
          .mi-ranks { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
          .mi-rank {
            background: #F9F8F5;
            border-radius: 8px;
            padding: .45rem .7rem;
          }
          .mi-rank-lbl {
            font-size: 9.5px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: .07em;
            color: #9CA3AF;
            margin-bottom: 3px;
          }
          .mi-rank-val {
            font-size: 15px;
            font-weight: 600;
            color: #111827;
          }
          .mi-badge {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-size: 10.5px;
            font-weight: 600;
            padding: 3px 9px;
            border-radius: 20px;
            background: #F3F4F6;
            color: #6B7280;
            border: 1px solid #E5E7EB;
          }
          .mi-badge svg { width: 12px; height: 12px; }

          /* ── Footer ── */
          .mi-footer {
            margin: 1.5rem 2.5rem 3rem;
            background: #fff;
            border: 1px solid #E5E3DD;
            border-radius: 12px;
            padding: 1.4rem 1.5rem;
            display: flex;
            align-items: flex-start;
            gap: 14px;
          }
          .mi-footer-icon {
            width: 38px;
            height: 38px;
            border-radius: 9px;
            background: #F3F4F6;
            border: 1px solid #E5E7EB;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .mi-footer-icon svg { width: 18px; height: 18px; color: #6B7280; }
          .mi-footer h3 {
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 4px;
            color: #111827;
          }
          .mi-footer p {
            font-size: 13px;
            color: #6B7280;
            line-height: 1.7;
          }
        `
      }} />

      <div className="mi">

        {/* Hero */}
        <header className="mi-hero">
          <div className="mi-chip">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Verified Alumni Network
          </div>
          <h1>Mentor Insights</h1>
          <p>
            Real guidance from IIT &amp; NIT alumni who cracked JEE. Get personalised answers
            on JoSAA &amp; CSAB — no guesswork, no generic advice.
          </p>
        </header>

        {/* Notice */}
        <div className="mi-notice">
          <div className="mi-notice-hd">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>Important — Please Read Before Submitting</span>
          </div>
          <div className="mi-notice-bd">
            <p>
              This feature is available to <strong>premium users only.</strong> Ensure your{" "}
              <strong>email address and mobile number</strong> in your profile are accurate —
              our team will use these to contact you.
            </p>
            <div className="mi-steps">
              <div className="mi-step">
                <div className="mi-step-num">1</div>
                <p>
                  Provide your <strong>JoSAA &amp; CSAB allocation details</strong> accurately
                  in the form. Mentor matching is based entirely on this data.
                </p>
              </div>
              <div className="mi-step">
                <div className="mi-step-num">2</div>
                <p>
                  Within <strong>1–2 days</strong>, a mentor from your allocated college will
                  reach out directly with honest, experience-based answers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mi-divider">
          <div className="mi-divider-line" />
          <div className="mi-divider-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Our Mentors
          </div>
          <div className="mi-divider-line" />
        </div>

        {/* Grid */}
        <div className="mi-grid">
          {MENTORS.map((mentor) => (
            <div key={mentor.name} className="mi-card">
              <div className="mi-card-top">
                <div className="mi-avatar" style={AVATAR_STYLES[mentor.color]}>
                  {mentor.initials}
                </div>
                <div>
                  <div className="mi-card-name">{mentor.name}</div>
                  <div className="mi-card-college">{mentor.college}</div>
                </div>
              </div>
              <div className="mi-sep" />
              <div className="mi-ranks">
                <div className="mi-rank">
                  <div className="mi-rank-lbl">JEE Mains</div>
                  <div className="mi-rank-val">{mentor.mainsRank}</div>
                </div>
                <div className="mi-rank">
                  <div className="mi-rank-lbl">JEE Adv.</div>
                  <div className="mi-rank-val">{mentor.advRank}</div>
                </div>
              </div>
              <div>
                <span className="mi-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                  {mentor.college} Alum
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mi-footer">
          <div className="mi-footer-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div>
            <h3>Need help? We&apos;re here.</h3>
            <p>
              Reach out for questions about the mentorship process, platform access, or if
              you haven&apos;t heard from a mentor within 2 days of submitting the form.
            </p>
          </div>
        </div>

      </div>
    </>
  );
}