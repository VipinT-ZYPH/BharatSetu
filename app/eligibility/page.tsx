import React from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import { EligibilityApiResponse, EligibilityProfile } from '@/lib/api/types';
import EligibilityCheckerClient from '@/components/eligibility/EligibilityCheckerClient';

export const dynamic = 'force-dynamic';

const DEFAULT_PROFILE: EligibilityProfile = {
  age: 34,
  state: 'Maharashtra',
  gender: 'Female',
  occupation: 'Farmer',
  annualIncomeInr: 180000,
  residence: 'Rural',
  socialCategory: 'General',
  ownsAgriculturalLand: true,
  needsBusinessLoan: false,
  needsHousingSupport: false,
};

export default async function EligibilityPage() {
  let initialResult: EligibilityApiResponse | null = null;
  let initialError: string | null = null;

  try {
    initialResult = await bharatsetuApi.checkEligibility(DEFAULT_PROFILE);
  } catch (err) {
    initialError = normalizeApiError(
      err,
      'Unable to evaluate eligibility against the backend service.'
    ).message;
  }

  return (
    <EligibilityCheckerClient
      initialProfile={DEFAULT_PROFILE}
      initialResult={initialResult}
      initialError={initialError}
    />
  );
}
