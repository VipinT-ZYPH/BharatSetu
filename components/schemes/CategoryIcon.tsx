import React from 'react';
import {
  Briefcase,
  Building2,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home,
  Sprout,
  Users,
} from 'lucide-react';
import { SchemeCategory } from '@/lib/api/types';

interface CategoryIconProps {
  category: SchemeCategory;
  className?: string;
}

export default function CategoryIcon({ category, className = 'h-5 w-5' }: CategoryIconProps) {
  switch (category) {
    case 'Agriculture':
      return <Sprout className={className} />;
    case 'Education':
      return <GraduationCap className={className} />;
    case 'Healthcare':
      return <HeartPulse className={className} />;
    case 'Women and Child Welfare':
      return <Users className={className} />;
    case 'Business and Entrepreneurship':
      return <Building2 className={className} />;
    case 'Employment':
      return <Briefcase className={className} />;
    case 'Housing':
      return <Home className={className} />;
    case 'Social Welfare':
      return <HeartHandshake className={className} />;
    default:
      return <Building2 className={className} />;
  }
}
