import Link from "next/link";
import { isLive, type NavLink } from "./site-nav";

type NavItemProps = {
  item: NavLink;
  /** Classes for the real link. */
  className: string;
  /** Classes for the non-clickable "coming soon" version. */
  disabledClassName: string;
  /** Classes for the small "Soon" badge. */
  badgeClassName: string;
  onNavigate?: () => void;
};

/**
 * Renders a normal link when the route exists. Routes that have not been
 * migrated yet render as plain text with a "Soon" badge instead of a dead link.
 */
export default function NavItem({
  item,
  className,
  disabledClassName,
  badgeClassName,
  onNavigate,
}: NavItemProps) {
  if (isLive(item.href)) {
    return (
      <Link href={item.href} onClick={onNavigate} className={className}>
        {item.label}
      </Link>
    );
  }

  const badge = item.badge ?? "Soon";
  return (
    <span className={disabledClassName}>
      <span>
        {item.label}
        <span className="sr-only"> ({badge === "Soon" ? "coming soon" : badge.toLowerCase()})</span>
      </span>
      <span aria-hidden="true" className={badgeClassName}>
        {badge}
      </span>
    </span>
  );
}
