import type { LucideIcon } from 'lucide-react';

export type PageKey =
  | 'home'
  | 'upload'
  | 'dashboard'
  | 'history'
  | 'pricing'
  | 'support'
  | 'settings'
  | 'admin'
  | 'status'
  | 'login'
  | 'privacy'
  | 'terms';

export interface NavItem {
  key: PageKey;
  label: string;
  icon?: LucideIcon;
}
