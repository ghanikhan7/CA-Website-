import {
  Briefcase,
  Building2,
  CalendarCheck,
  Coins,
  Factory,
  FileCheck2,
  HeartPulse,
  Landmark,
  Laptop,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import type { ServiceIconName } from '../../types';

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (name) {
    case 'FileCheck2':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'Coins':
      return <Coins className={className} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'Laptop':
      return <Laptop className={className} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Factory':
      return <Factory className={className} aria-hidden="true" />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'HeartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'Landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'CalendarCheck':
      return <CalendarCheck className={className} aria-hidden="true" />;
  }
}
