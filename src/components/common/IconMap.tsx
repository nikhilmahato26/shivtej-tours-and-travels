import React from 'react';
import {
  Award,
  Building2,
  Camera,
  Car,
  Compass,
  Heart,
  Landmark,
  MapPin,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import type { IconKey } from '@/types/travel';

interface IconMapProps {
  name: IconKey;
  className?: string;
}

export const ServiceLucideIcon: React.FC<IconMapProps> = ({
  name,
  className = 'h-5 w-5',
}) => {
  switch (name) {
    case 'car':
      return <Car className={className} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'route':
      return <Route className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'camera':
      return <Camera className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'sparkles':
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
};
