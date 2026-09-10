"use client";

import { CollegeFee } from "@/lib/api/fees.api";

interface Props {
  fees: CollegeFee | null;
  loading?: boolean;
}

export default function FeeBreakdown({ fees, loading }: Props) {
  if (loading) {
    return (
      <div className="brutalist-card bg-white p-12 flex flex-col items-center justify-center gap-4 min-h-[200px]">
        <span className="material-symbols-outlined text-5xl text-[#10b981] animate-spin">progress_activity</span>
        <p className="font-black uppercase text-sm tracking-widest text-gray-400">Loading fee data...</p>
      </div>
    );
  }

  if (!fees) {
    return (
      <div className="brutalist-card bg-white p-12 flex flex-col items-center justify-center gap-4 min-h-[200px]">
        <span className="material-symbols-outlined text-5xl text-gray-300">receipt_long</span>
        <p className="font-black uppercase text-sm tracking-widest text-gray-400">Select an institute to view fees</p>
      </div>
    );
  }

  const {
    tuitionFee,
    semesterFee,
    nonRefundableOneTimePayment,
    hostelMessFee,
    refundableDeposit,
    totalAmount,
  } = fees;

  return (
    <>
      {/* Total Banner */}
      <div className="brutalist-card bg-[#10b981] p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-[#1e0f24] opacity-70">
              Total Amount (1st Semester)
            </h3>
            <p className="text-6xl font-black text-[#1e0f24]">
              ₹{totalAmount.toLocaleString("en-IN")}
            </p>
          </div>
          <span className="material-symbols-outlined text-5xl">receipt_long</span>
        </div>
        <div className="bg-white/30 p-4 border border-[#1e0f24] font-bold text-sm">
          * The fees shown are approximate estimates and may vary slightly. The actual fee is expected to be close to this amount. Please note that the displayed fee is for one semester only and not for the entire academic year.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Tuition Fee */}
        <div className="brutalist-card bg-white p-6">
          <h4 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#10b981]" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
            Tuition Fee
          </h4>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">Tuition Fee</span>
            <span className="font-black text-xl">₹{tuitionFee.toLocaleString("en-IN")}</span>
          </div>
        </div>

        {/* Semester Fee */}
        <div className="brutalist-card bg-white p-6">
          <h4 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#10b981]" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
            Semester Fee
          </h4>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">Semester Fee (Non-Refundable)</span>
            <span className="font-black text-xl">₹{semesterFee.toLocaleString("en-IN")}</span>
          </div>
        </div>

        {/* Hostel & Mess */}
        <div className="brutalist-card bg-white p-6">
          <h4 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#10b981]" style={{ fontVariationSettings: "'FILL' 1" }}>hotel</span>
            Hostel &amp; Mess
          </h4>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">Hostel &amp; Mess Fee</span>
            <span className="font-black text-xl">₹{hostelMessFee.toLocaleString("en-IN")}</span>
          </div>
        </div>

        {/* One-Time Payment */}
        <div className="brutalist-card bg-white p-6">
          <h4 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#10b981]" style={{ fontVariationSettings: "'FILL' 1" }}>add_card</span>
            One-Time Payment
          </h4>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">Non-Refundable (One Time)</span>
            <span className="font-black text-xl">₹{nonRefundableOneTimePayment.toLocaleString("en-IN")}</span>
          </div>
        </div>

        {/* Refundable Deposit — full width */}
        <div className="brutalist-card bg-white p-6 md:col-span-2">
          <h4 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#10b981]" style={{ fontVariationSettings: "'FILL' 1" }}>savings</span>
            Refundable Deposit
          </h4>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">Refundable Deposit (One-time at Admission)</span>
            <span className="font-black text-xl">₹{refundableDeposit.toLocaleString("en-IN")}</span>
          </div>
          <p className="text-xs text-gray-400 font-medium mt-3 pt-3 border-t border-gray-100">
            * This amount is refundable at the time of leaving the institute.
          </p>
        </div>

      </div>
    </>
  );
}