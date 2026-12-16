import React from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { EligibilityProfile } from '@/lib/api/types';
import EligibilityCheckerClient from '@/components/eligibility/EligibilityCheckerClient';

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
  const initialResult = await bharatsetuApi.checkEligibility(DEFAULT_PROFILE);

  return (
    <EligibilityCheckerClient
      initialProfile={DEFAULT_PROFILE}
      initialResult={initialResult}
    />
  );
}
