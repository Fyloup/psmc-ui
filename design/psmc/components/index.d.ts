import type * as React from 'react';
export type IconName = 'arrow-right' | 'arrow-up' | 'arrow-down' | 'arrow-up-right' | 'download' | 'upload' | 'at' | 'plus' | 'minus' | 'check' | 'close' | 'chevron-down' | 'chevron-up' | 'chevron-left' | 'chevron-right' | 'search' | 'calendar' | 'clock' | 'info' | 'alert' | 'check-circle' | 'more' | 'list' | 'grid' | 'file' | 'folder' | 'align-left' | 'align-center' | 'home' | 'settings';
/** Stroke icon, 18px in components, currentColor. */
export declare function Icon(props: { name: IconName; className?: string }): React.ReactElement;
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = brand fill, one per view. secondary = brand-strong outline. tertiary = brand-strong text, underline on hover. */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** sm = 36px (dense desktop UI only), md = 44px (default, touch target), lg = 52px (hero). */
  size?: 'sm' | 'md' | 'lg';
  /** Element before the label, usually <Icon name="download" />; sized 16 / 18 / 20px with the button. Replaced by the spinner while loading. */
  startIcon?: React.ReactNode;
  /** Element after the label, usually <Icon name="arrow-right" /> for a link. */
  endIcon?: React.ReactNode;
  /** Shows a spinner in place of startIcon, keeps the label and variant colours, blocks clicks, sets aria-busy. Ignored when disabled. */
  loading?: boolean;
  /** Screen-reader text added while loading; defaults to "Loading". */
  loadingLabel?: string;
  /** Renders an <a>. With disabled, the link loses its href and gets aria-disabled. */
  href?: string;
  /** Greyed-out, not clickable. Prefer keeping actions enabled and explaining why they can't run. */
  disabled?: boolean;
}
export declare function Button(props: ButtonProps): React.ReactElement;
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required accessible name, also shown as tooltip. */
  label: string;
  /** Same levels as Button; defaults to secondary (outlined circle). tertiary = icon only, brand-soft circle on hover. */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** sm = 36px, md = 44px (default), lg = 52px; icon 16 / 18 / 20px. */
  size?: 'sm' | 'md' | 'lg';
  /** Renders an <a>. With disabled, the link loses its href and gets aria-disabled. */
  href?: string;
  disabled?: boolean;
  /** Spinner in place of the icon, clicks blocked, aria-busy; the accessible name gets ", Loading". */
  loading?: boolean;
  loadingLabel?: string;
  /** The icon, as an element: <Icon name="at" /> or an official brand logo (svg or img); sized 16 / 18 / 20px with the button. */
  children: React.ReactNode;
}
export declare function IconButton(props: IconButtonProps): React.ReactElement;
export declare function TechTag(props: { icon?: React.ReactNode; children: React.ReactNode }): React.ReactElement;
export declare function SectionLabel(props: { as?: 'h2' | 'h3'; children: React.ReactNode }): React.ReactElement;
export interface CardProps {
  title: string;
  /** Heading level of the title; defaults to h3. */
  as?: 'h2' | 'h3' | 'h4';
  /** Uppercase meta line, e.g. "Role - Organisation". */
  meta?: string;
  description?: string;
  /** Dash-bulleted points. */
  points?: string[];
  tags?: React.ReactNode[];
  /** 56px square slot (image or logo) on a brand-soft ground. */
  media?: React.ReactNode;
  /** Primary brand button with a trailing arrow. */
  action?: { label: string; href?: string; onClick?: () => void };
}
export declare function Card(props: CardProps): React.ReactElement;
declare global { interface Window { PSMC: { Button: typeof Button; IconButton: typeof IconButton; TechTag: typeof TechTag; SectionLabel: typeof SectionLabel; Card: typeof Card; Icon: typeof Icon } } }
