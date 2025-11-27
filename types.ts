import { LucideIcon } from 'lucide-react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  text: string;
  babyAge: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}