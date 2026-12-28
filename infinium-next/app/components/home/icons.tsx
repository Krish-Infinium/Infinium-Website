import type { ReactNode } from "react";

/* Icon shapes copied from the original Infinium website (existing-website/index.html). */

export function Icon({ children, className = "h-8 w-8" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const serviceIcons: Record<string, ReactNode> = {
  "Web Development": (
    <><rect height="16" rx="2" width="18" x="3" y="4" /><path d="M3 9h18M8 13l-2 2 2 2m8-4 2 2-2 2" /></>
  ),
  "UI/UX & Product Design": (
    <><path d="M4 7h16v12H4zM8 3h8M8 19v2m8-2v2" /><path d="M8 11h8m-8 4h5" /></>
  ),
  "Mobile App Development": (
    <><rect height="20" rx="2" width="10" x="7" y="2" /><path d="M11 18h2" /></>
  ),
  "E-commerce Development": (
    <><path d="M3 9h18l-2 12H5L3 9ZM2 9l2-5h16l2 5M9 13h6" /></>
  ),
  "AI Development & Automation": (
    <><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M19 5l-3 3M8 16l-3 3" /><circle cx="12" cy="12" r="4" /></>
  ),
  "360° Digital Marketing": (
    <><path d="M3 11v3a2 2 0 0 0 2 2h3l8 4V4L8 8H5a2 2 0 0 0-2 2v1Zm13-2a4 4 0 0 1 0 6" /></>
  ),
  "QA & Testing": (
    <><path d="m9 12 2 2 4-4" /><path d="M12 3 4 6v6c0 5 3 8 8 9 5-1 8-4 8-9V6l-8-3Z" /></>
  ),
  "Dedicated Resources": (
    <><circle cx="9" cy="8" r="3" /><path d="M3 21v-2a6 6 0 0 1 12 0v2M17 8h4m-2-2v4M17 15h4m-2-2v4" /></>
  ),
  "AWS Cloud & DevOps Services": (
    <><path d="M7 18a5 5 0 1 1 0-10 6 6 0 0 1 11-1 5 5 0 0 1-1 10H7Z" /><path d="m10 13 2-2 2 2m-2-2v9" /></>
  ),
  "Magento Development": (
    <><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 0v20M3 7l9 5 9-5" /></>
  ),
  "Shopify Development": (
    <><path d="M5 4h14l2 4-9 13L3 8l2-4Zm-2 4h18M9 4l3 17 3-17" /></>
  ),
  "Internet of Things (IoT)": (
    <><rect height="7" rx="1" width="7" x="3" y="3" /><rect height="7" rx="1" width="7" x="14" y="3" /><rect height="7" rx="1" width="7" x="3" y="14" /><path d="M17.5 14v7m-3.5-3.5h7" /></>
  ),
};

export const industryIcons: Record<string, ReactNode> = {
  "Technology": (
    <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M8 23h8M12 19v4" /></>
  ),
  "Healthcare": (
    <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /></>
  ),
  "Automotive": (
    <><path d="M5 17h14l2-7-3-5H6l-3 5 2 7ZM5 17v3M19 17v3M3 11h18M7 14h2M15 14h2" /></>
  ),
  "Telecommunications": (
    <><rect x="5" y="3" width="14" height="18" rx="3" /><path d="M9 7h6M10 17h4" /></>
  ),
  "Consulting": (
    <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V4h8v3M3 13h18" /></>
  ),
  "Energy": (
    <><path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z" /></>
  ),
  "FMCG": (
    <><path d="m12 2 9 5-9 5-9-5 9-5ZM3 7v10l9 5 9-5V7M12 12v10" /></>
  ),
  "Education": (
    <><path d="M12 6c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1ZM12 6v15" /></>
  ),
  "Media": (
    <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="m10 8 6 4-6 4V8Z" /></>
  ),
  "Manufacturing": (
    <><path d="M3 21V9l7 4V9l7 4V4h4v17H3ZM7 17h2M13 17h2" /></>
  ),
  "Real Estate": (
    <><path d="M4 21V4h16v17M2 21h20M8 8h2M14 8h2M8 12h2M14 12h2M10 21v-5h4v5" /></>
  ),
  "Engineering": (
    <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>
  ),
  "Retail & eCommerce": (
    <><path d="M2 4h3l3 13h12l2-9H6M9 21h.01M19 21h.01" /></>
  ),
  "Fashion": (
    <><path d="m8 3-6 5 4 5 2-2v10h8V11l2 2 4-5-6-5c-2 3-6 3-8 0Z" /></>
  ),
  "Finance & Fintech": (
    <><path d="m12 2 10 6H2l10-6ZM4 10v9M9 10v9M15 10v9M20 10v9M2 22h20" /></>
  ),
  "Diamond & Jewelry": (
    <><path d="M6 3h12l5 7-11 12L1 10l5-7ZM1 10h22M8 3l-3 7 7 12 7-12-3-7" /></>
  ),
  "Logistics": (
    <><path d="M2 5h12v12H2zM14 9h5l3 4v4h-8M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>
  ),
  "Hospitality": (
    <><path d="M4 6h13v10a6 6 0 0 1-12 0V6ZM17 8h3a3 3 0 0 1 0 6h-3M3 22h16" /></>
  ),
};
