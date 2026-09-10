'use client';

import React from 'react';
import Link from 'next/link';
import PredictorForm, { PredictorFormData } from '@/components/predictor/PredictorForm';
import ResultsPanel from '@/components/predictor/ResultsPanel';
import api from '@/lib/axios';

export default function PredictorPage() {
  const [results, setResults] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [lastPayload, setLastPayload] = React.useState<PredictorFormData | null>(null);

  // Mobile: track which panel is visible
  const [mobileView, setMobileView] = React.useState<'form' | 'results'>('form');

  const handleFormSubmit = async (formData: PredictorFormData) => {
    try {
      setLoading(true);
      setError('');
      setResults(null);
      setLastPayload(formData);

      // On mobile, switch to results panel immediately (shows loading spinner)
      setMobileView('results');

      const response = await api.post('/predictor/analyze', {
        rank: Number(formData.rank),
        category: formData.category,
        gender: formData.gender,
        homeState: formData.homeState,
        examType: formData.examType,
        branch: formData.branch,
        college: formData.preferredCollege,
        instituteType: formData.collegeType,
      });

      setResults(response.data.data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
      `}</style>

      {/* ── Desktop: side-by-side (unchanged) ── Mobile: single panel at a time ── */}
      <div className="flex flex-col lg:flex-row w-full h-screen bg-[#F9F9F9] text-[#0A0A0A] overflow-hidden">

        {/* ── FORM PANEL ── hidden on mobile when results are showing ── */}
        <div className={`
          lg:block lg:w-[400px] xl:w-[450px] h-full
          ${mobileView === 'form' ? 'flex flex-col w-full' : 'hidden'}
        `}>
          <PredictorForm onSubmit={handleFormSubmit} />
        </div>

        {/* ── RESULTS PANEL ── hidden on mobile when form is showing ── */}
        <div className={`
          lg:flex flex-1 flex-col h-full overflow-hidden
          ${mobileView === 'results' ? 'flex w-full' : 'hidden'}
        `}>

          {/* Mobile-only: back button to return to form */}
          <div className="lg:hidden shrink-0 px-5 pt-5">
            <button
              onClick={() => setMobileView('form')}
              className="inline-flex items-center gap-2 text-[#878787] hover:text-[#0A0A0A] transition-colors group"
            >
              <span className="material-symbols-outlined text-2xl group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              <span className="font-medium uppercase tracking-[1px] text-[13px]">
                Edit Details
              </span>
            </button>
          </div>

          <ResultsPanel
            results={results}
            loading={loading}
            error={error}
            onRetry={() => {
              if (lastPayload) handleFormSubmit(lastPayload);
            }}
          />
        </div>

      </div>
    </>
  );
}