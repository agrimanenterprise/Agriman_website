"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkItem {
  label: string;
  href: string;
}

interface HeaderNavProps {
  links: NavLinkItem[];
}

export function HeaderNav({ links }: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation">
      <ul className="flex items-center gap-4 sm:gap-8">
        {links.map((link) => {
          const isRouteLink = !link.href.includes("#");
          const isActive =
            isRouteLink &&
            (pathname === link.href || pathname.startsWith(`${link.href}/`));

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-sm py-1 text-[13px] font-medium transition-colors sm:text-sm after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-grape-red after:transition-all after:duration-300 ${
                  isActive
                    ? "text-burgundy after:w-full"
                    : "text-charcoal/80 hover:text-burgundy after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
