'use client';

import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ApiErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export default function ApiErrorState({
  title = 'Unable to load data',
  message,
  onRetry,
}: ApiErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50/80 p-6 text-red-900"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 text-red-700 shrink-0" />
        <div className="flex-1">
          <h2 className="font-display text-base font-semibold text-red-950">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-red-800">{message}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retry Request</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
