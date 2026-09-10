"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import FeeBreakdown from "./FeeBreakdown";
import {
  fetchFeeByCollegeAndCategory,
  CollegeFee,
} from "@/lib/api/fees.api";

export type InstType = "IIT" | "NIT" | "IIIT";

export type Category =
  | "General / OBC (Income > 5L)"
  | "General / OBC / EWS (Income 1L to 5L)"
  | "General / OBC / EWS (Income below 1L)"
  | "SC / ST / All PwD";

const CATEGORIES: Category[] = [
  "General / OBC (Income > 5L)",
  "General / OBC / EWS (Income 1L to 5L)",
  "General / OBC / EWS (Income below 1L)",
  "SC / ST / All PwD",
];

const COLLEGES: Record<InstType, string[]> = {
  IIT: [
    "IIT - Bhu",
    "IIT - Bhilai",
    "IIT - Bhubaneshwar",
    "IIT - Bombay",
    "IIT - Delhi",
    "IIT - Dhanbad",
    "IIT - Dharwad",
    "IIT - Gandhinagar",
    "IIT - Goa",
    "IIT - Guwahati",
    "IIT - Hyderabad",
    "IIT - Indore",
    "IIT - Jammu",
    "IIT - Jodhpur",
    "IIT - Kanpur",
    "IIT - Kharagpur",
    "IIT - Madras",
    "IIT - Mandi",
    "IIT - Palakkad",
    "IIT - Patna",
    "IIT - Roorkee",
    "IIT - Ropar",
    "IIT - Tirupati",
  ],
  NIT: [
    "MANIT Bhopal",
    "MNIT Jaipur",
    "NIT Agartala",
    "NIT Allahabad",
    "NIT Andhra Pradesh",
    "NIT Arunachal Pradesh",
    "NIT Calicut",
    "NIT Delhi",
    "NIT Durgapur",
    "NIT Goa",
    "NIT Hamirpur",
    "NIT Jalandhar",
    "NIT Jamshedpur",
    "NIT Karnataka Surathkal",
    "NIT Kurukshetra",
    "NIT Manipur",
    "NIT Meghalaya",
    "NIT Mizoram",
    "NIT Nagaland",
    "NIT Patna",
    "NIT Raipur",
    "NIT Rourkela",
    "NIT Sikkim",
    "NIT Silchar",
    "NIT Tiruchirappalli",
    "NIT Uttarakhand",
    "NIT Warangal",
    "SVNIT Surat",
    "VNIT Nagpur",
  ],
  IIIT: [
    "IIIT - Agartala",
    "IIIT - Allahabad",
    "IIIT - Bhagalpur",
    "IIIT - Bhopal",
    "IIIT - Bhubaneswar",
    "IIIT - Dharwad",
    "IIIT - Guwahati",
    "IIIT - Kalyani",
    "IIIT - Kota",
    "IIIT - Kottayam",
    "IIIT - Kurnool",
    "IIIT - Lucknow",
    "IIIT - Nayaraipur",
    "IIIT - Pune",
    "IIIT - Raichur",
    "IIIT - Ranchi",
    "IIIT - Senapati, Manipur",
    "IIIT - Sonepat",
    "IIIT - Sricity",
    "IIIT - Surat",
    "IIIT - Trichy",
    "IIIT - Una",
    "IIIT - Vadodara",
    "IIITDM - Jabalpur",
    "IIITDM - Kanchipuram",
    "IIITM - Gwalior",
    "IIITN  - Nagpur",
    "IIITV-ICD, Diu",
    "IIT RAM, Ahmedabad, Gujarat",
  ],
};

// ── Custom always-downward dropdown ──────────────────────────────────────────
function Dropdown({
  value,
  options,
  onChange,
  disabled,
}: {
  value: string;
  options: { label: string; value: string }[];
  onChange: (val: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((p) => !p)}
        className="w-full h-14 px-4 font-bold text-[#1e0f24] text-left flex items-center justify-between brutalist-input bg-white disabled:opacity-50"
      >
        <span className="truncate">{selected?.label ?? value}</span>
        <span
          className="material-symbols-outlined text-base ml-2 flex-shrink-0 transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          expand_more
        </span>
      </button>

      {open && (
        <ul
          className="absolute left-0 top-full mt-1 w-full bg-white border-2 border-[#1e0f24] z-50 max-h-56 overflow-y-auto"
          style={{ boxShadow: "4px 4px 0px #1e0f24" }}
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`px-4 py-3 font-bold text-sm cursor-pointer hover:bg-[#10b981] hover:text-[#1e0f24] transition-colors border-b border-gray-100 last:border-0 ${
                opt.value === value ? "bg-[#1e0f24] text-white" : ""
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function FeeCalculator() {
  const [instType, setInstType] = useState<InstType>("IIT");
  const [selectedCollege, setSelectedCollege] = useState<string>(COLLEGES.IIT[0]);
  const [category, setCategory] = useState<Category>("General / OBC (Income > 5L)");

  const [fees, setFees] = useState<CollegeFee | null>(null);
  const [feeLoading, setFeeLoading] = useState(false);

  // When type changes, reset college to first of new list
  const handleTypeChange = (type: InstType) => {
    setInstType(type);
    setSelectedCollege(COLLEGES[type][0]);
    setFees(null);
  };

  // Fetch fees whenever college or category changes
  useEffect(() => {
    if (!selectedCollege) return;
    setFeeLoading(true);
    fetchFeeByCollegeAndCategory(selectedCollege, category)
      .then((data) => setFees(data))
      .finally(() => setFeeLoading(false));
  }, [selectedCollege, category]);

  const collegeOptions = COLLEGES[instType].map((c) => ({ label: c, value: c }));
  const categoryOptions = CATEGORIES.map((c) => ({ label: c, value: c }));

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;700;900&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .brutalist-card { border: 3px solid #1e0f24; box-shadow: 6px 6px 0px #1e0f24; }
            .brutalist-input { border: 2px solid #1e0f24; border-radius: 0px !important; }
            .brutalist-input:focus { outline: none; border-color: #10b981; box-shadow: 4px 4px 0px #10b981; }
            .font-display { font-family: 'Public Sans', sans-serif; }
          `,
        }}
      />

      <div className="bg-[#f8f6f6] font-display text-[#1e0f24] min-h-screen flex">
        <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
          <header className="mb-12">
            <div className="md:hidden mb-6 flex justify-between items-center border-b border-[#1e0f24]/10 pb-4">
              <Link href="/" className="text-lg font-black uppercase tracking-tighter">
                JoSAA Portal
              </Link>
              <Link
                href="/"
                className="flex items-center gap-1 text-sm font-bold uppercase border-2 border-[#1e0f24] px-3 py-1"
              >
                <span className="material-symbols-outlined text-xs">arrow_back</span> Back
              </Link>
            </div>
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4 text-[#1e0f24]">
              Institute Fees{" "}
              <span className="text-[#10b981] underline decoration-8 underline-offset-8">
                Calculator
              </span>
            </h2>
            <p className="text-lg font-medium text-gray-600 max-w-2xl">
              Get an accurate estimate of your semester-wise expenses. Select your institute and
              category to see the complete fee breakdown directly from JoSAA data.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Input Form */}
            <section className="lg:col-span-5 brutalist-card bg-white p-8">
              <h3 className="text-xl font-black uppercase mb-8 border-b-4 border-[#1e0f24] pb-2 inline-block">
                Configurations
              </h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>

                {/* 1. Institute Type */}
                <div>
                  <p className="text-xs font-black uppercase tracking-widest mb-3">
                    1. Select Institute Type
                  </p>
                  <div className="grid grid-cols-3 gap-0 border-2 border-[#1e0f24]">
                    {(["IIT", "NIT", "IIIT"] as InstType[]).map((type, i) => (
                      <label key={type} className="cursor-pointer">
                        <input
                          checked={instType === type}
                          onChange={() => handleTypeChange(type)}
                          className="peer hidden"
                          name="type"
                          type="radio"
                        />
                        <div
                          className={`py-3 text-center font-black uppercase text-sm peer-checked:bg-[#1e0f24] peer-checked:text-white transition-colors${
                            i > 0 ? " border-l-2 border-[#1e0f24]" : ""
                          }`}
                        >
                          {type}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 2. Institution Name */}
                <div>
                  <label className="text-xs font-black uppercase tracking-widest mb-3 block">
                    2. Institution Name
                  </label>
                  <Dropdown
                    value={selectedCollege}
                    options={collegeOptions}
                    onChange={(val) => {
                      setSelectedCollege(val);
                      setFees(null);
                    }}
                  />
                </div>

                {/* 3. Category */}
                <div>
                  <label className="text-xs font-black uppercase tracking-widest mb-3 block">
                    3. Category
                  </label>
                  <Dropdown
                    value={category}
                    options={categoryOptions}
                    onChange={(val) => setCategory(val as Category)}
                  />
                </div>

              </form>
            </section>

            {/* Results */}
            <section className="lg:col-span-7 space-y-6">
              <FeeBreakdown fees={fees} loading={feeLoading} />
            </section>
          </div>
        </main>
      </div>
    </>
  );
}