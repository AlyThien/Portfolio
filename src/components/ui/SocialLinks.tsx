import { Mail } from 'lucide-react';
import { site } from '@/data/site';
import { hasPlaceholder } from '@/lib/placeholders';
import { BrandIcon } from './BrandIcon';
import { Text } from './Text';

const links = [
  { label: 'GitHub', value: site.github, href: site.github, icon: <BrandIcon name="github" /> },
  { label: 'LinkedIn', value: site.linkedin, href: site.linkedin, icon: <BrandIcon name="linkedin" /> },
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: <Mail size={20} aria-hidden="true" /> },
];

/** Links that still hold a placeholder are shown as text, never as a dead link. */
export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${className}`}>
      {links.map(({ label, value, href, icon }) => {
        const isMissing = hasPlaceholder(value);
        if (isMissing && !site.showPlaceholders) return null;
        return (
          <li key={label}>
            {isMissing ? (
              <span className="inline-flex min-h-11 items-center gap-2 text-soft">
                {icon}
                <Text>{value}</Text>
              </span>
            ) : (
              <a href={href} className="link inline-flex min-h-11 items-center gap-2 font-medium">
                {icon}
                {label}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
