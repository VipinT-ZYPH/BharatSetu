'use client';

import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, UserCheck } from 'lucide-react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import {
  EligibilityApiResponse,
  EligibilityProfile,
  INDIAN_STATES,
} from '@/lib/api/types';
import SchemeCard from '@/components/schemes/SchemeCard';
import ApiErrorState from '@/components/common/ApiErrorState';

const PRESET_PROFILES: { label: string; profile: EligibilityProfile }[] = [
  {
    label: 'Small Farmer (Maharashtra)',
    profile: {
      age: 38,
      state: 'Maharashtra',
      gender: 'Female',
      occupation: 'Farmer',
      annualIncomeInr: 160000,
      residence: 'Rural',
      socialCategory: 'OBC',
      ownsAgriculturalLand: true,
      needsBusinessLoan: false,
      needsHousingSupport: true,
    },
  },
  {
    label: 'College Student',
    profile: {
      age: 20,
      state: 'Uttar Pradesh',
      gender: 'Male',
      occupation: 'Student',
      annualIncomeInr: 190000,
      residence: 'Urban',
      socialCategory: 'OBC',
      ownsAgriculturalLand: false,
      needsBusinessLoan: false,
      needsHousingSupport: false,
    },
  },
  {
    label: 'Micro-Enterprise Founder',
    profile: {
      age: 29,
      state: 'Karnataka',
      gender: 'Female',
      occupation: 'Self-Employed / Entrepreneur',
      annualIncomeInr: 420000,
      residence: 'Urban',
      socialCategory: 'SC',
      ownsAgriculturalLand: false,
      needsBusinessLoan: true,
      needsHousingSupport: false,
    },
  },
];

interface EligibilityCheckerClientProps {
  initialProfile: EligibilityProfile;
  initialResult: EligibilityApiResponse | null;
  initialError?: string | null;
}

export default function EligibilityCheckerClient({
  initialProfile,
  initialResult,
  initialError = null,
}: EligibilityCheckerClientProps) {
  const [profile, setProfile] = useState<EligibilityProfile>(initialProfile);
  const [result, setResult] = useState<EligibilityApiResponse | null>(initialResult);
  const [isChecking, setIsChecking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(initialError);

  const evaluateProfile = async (targetProfile: EligibilityProfile) => {
    setIsChecking(true);
    setErrorMsg(null);
    try {
      const res = await bharatsetuApi.checkEligibility(targetProfile);
      setResult(res);
    } catch (err) {
      setErrorMsg(
        normalizeApiError(err, 'Unable to evaluate eligibility against the backend service.')
          .message
      );
    } finally {
      setIsChecking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    evaluateProfile(profile);
  };

  const handleReset = () => {
    setProfile(initialProfile);
    evaluateProfile(initialProfile);
  };

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-160px)] pb-16">
      <section className="border-b border-slate-200 bg-[#0B1F3B] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">
            Scheme Eligibility Checker
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-300">
            Enter your demographic and household profile to screen matching central and state government welfare schemes.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Sample Presets */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">Sample Profiles:</span>
          {PRESET_PROFILES.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setProfile(preset.profile);
                evaluateProfile(preset.profile);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#0B1F3B]/40 hover:text-[#0B1F3B]"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form Column */}
          <form
            onSubmit={handleSubmit}
            className="h-fit rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#0B1F3B]" />
                <h2 className="font-display text-base font-bold text-[#0B1F3B]">
                  Citizen Profile
                </h2>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1F3B]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {/* Age & Gender */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="elig-age" className="block text-xs font-semibold text-slate-700">
                    Age (Years)
                  </label>
                  <input
                    id="elig-age"
                    type="number"
                    min={0}
                    max={110}
                    required
                    value={profile.age}
                    onChange={(e) =>
                      setProfile((prev) => ({
                        ...prev,
                        age: Math.max(0, Math.min(110, Number(e.target.value) || 0)),
                      }))
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-[#0B1F3B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="elig-gender" className="block text-xs font-semibold text-slate-700">
                    Gender
                  </label>
                  <select
                    id="elig-gender"
                    value={profile.gender}
                    onChange={(e) =>
                      setProfile((prev) => ({
                        ...prev,
                        gender: e.target.value as EligibilityProfile['gender'],
                      }))
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[#0B1F3B] focus:outline-none"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* State */}
              <div>
                <label htmlFor="elig-state" className="block text-xs font-semibold text-slate-700">
                  State / Union Territory
                </label>
                <select
                  id="elig-state"
                  value={profile.state}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, state: e.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[#0B1F3B] focus:outline-none"
                >
                  {INDIAN_STATES.filter((s) => s !== 'All India').map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Occupation */}
              <div>
                <label htmlFor="elig-occupation" className="block text-xs font-semibold text-slate-700">
                  Primary Occupation
                </label>
                <select
                  id="elig-occupation"
                  value={profile.occupation}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      occupation: e.target.value as EligibilityProfile['occupation'],
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[#0B1F3B] focus:outline-none"
                >
                  <option value="Farmer">Farmer</option>
                  <option value="Student">Student</option>
                  <option value="Self-Employed / Entrepreneur">Self-Employed / Entrepreneur</option>
                  <option value="Unemployed / Job Seeker">Unemployed / Job Seeker</option>
                  <option value="Daily Wage / Informal Worker">Daily Wage / Informal Worker</option>
                  <option value="Salaried">Salaried</option>
                  <option value="Homemaker">Homemaker</option>
                  <option value="Senior Citizen">Senior Citizen</option>
                </select>
              </div>

              {/* Annual Income */}
              <div>
                <label htmlFor="elig-income" className="block text-xs font-semibold text-slate-700">
                  Annual Household Income (INR ₹)
                </label>
                <input
                  id="elig-income"
                  type="number"
                  min={0}
                  step={10000}
                  required
                  value={profile.annualIncomeInr}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      annualIncomeInr: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-[#0B1F3B] focus:outline-none"
                />
                <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
                  ₹{profile.annualIncomeInr.toLocaleString('en-IN')} / year
                </p>
              </div>

              {/* Residence & Social Category */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="elig-residence" className="block text-xs font-semibold text-slate-700">
                    Area Type
                  </label>
                  <select
                    id="elig-residence"
                    value={profile.residence}
                    onChange={(e) =>
                      setProfile((prev) => ({
                        ...prev,
                        residence: e.target.value as 'Rural' | 'Urban',
                      }))
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[#0B1F3B] focus:outline-none"
                  >
                    <option value="Rural">Rural</option>
                    <option value="Urban">Urban</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="elig-category" className="block text-xs font-semibold text-slate-700">
                    Social Category
                  </label>
                  <select
                    id="elig-category"
                    value={profile.socialCategory}
                    onChange={(e) =>
                      setProfile((prev) => ({
                        ...prev,
                        socialCategory: e.target.value as EligibilityProfile['socialCategory'],
                      }))
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[#0B1F3B] focus:outline-none"
                  >
                    <option value="General">General</option>
                    <option value="EWS">EWS</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                  </select>
                </div>
              </div>

              {/* Additional Specific Checkboxes */}
              <div className="space-y-2.5 border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold text-slate-700">Additional Household Flags</p>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.ownsAgriculturalLand}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, ownsAgriculturalLand: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#0B1F3B] focus:ring-[#0B1F3B]"
                  />
                  <span>Family holds cultivable agricultural land</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.needsBusinessLoan}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, needsBusinessLoan: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#0B1F3B] focus:ring-[#0B1F3B]"
                  />
                  <span>Seeking loan or subsidy for new/existing business</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.needsHousingSupport}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, needsHousingSupport: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#0B1F3B] focus:ring-[#0B1F3B]"
                  />
                  <span>Need housing construction or home loan subsidy</span>
                </label>
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#D96B27] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C25A1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Find Matching Schemes</span>
              </button>
            </div>
          </form>

          {/* Right Matches Column */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
              <p className="text-sm font-semibold text-[#0B1F3B]">
                {isChecking ? (
                  'Evaluating eligibility criteria...'
                ) : (
                  <>
                    <span className="font-mono tabular-nums">{result?.totalMatches || 0}</span>{' '}
                    potential scheme matches for your profile
                  </>
                )}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Ranked by rule alignment across age, {profile.state} domicile, {profile.occupation.toLowerCase()} status, and income limits.
              </p>
            </div>

            {isChecking && (
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {[1, 2, 3, 4].map((s) => (
                  <div
                    key={s}
                    className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white p-6"
                  />
                ))}
              </div>
            )}

            {!isChecking && errorMsg && (
              <div className="mt-6">
                <ApiErrorState
                  title="Eligibility check failed"
                  message={errorMsg}
                  onRetry={() => evaluateProfile(profile)}
                />
              </div>
            )}

            {!isChecking && !errorMsg && result && result.matches.length === 0 && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
                <h3 className="font-display text-lg font-semibold text-[#0B1F3B]">
                  No direct scheme matches found for this combination
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  Adjust income threshold, occupation, or explore all indexed central and state schemes directly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 rounded-lg bg-[#0B1F3B] px-4 py-2 text-sm font-medium text-white hover:bg-[#143360]"
                >
                  Reset Profile
                </button>
              </div>
            )}

            {!isChecking && !errorMsg && result && result.matches.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {result.matches.map((match) => (
                  <SchemeCard
                    key={match.scheme.id}
                    scheme={match.scheme}
                    matchScore={match.matchScore}
                    matchedCriteria={match.matchedCriteria}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
