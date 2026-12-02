import Link from 'next/link';
import LocalTime from './LocalTime';
import Wordmark from './Wordmark';
import { isExternal } from '@/lib/site-defaults';

function FooterLink({ link }) {
  const cls = 'inline-block py-1 text-soft transition-colors hover:text-fg';
  const page = link.href.startsWith('/') && !/\.\w+$/.test(link.href);
  return page ? (
    <Link href={link.href} className={cls}>{link.label}</Link>
  ) : (
    <a href={link.href} target={isExternal(link.href) ? '_blank' : undefined} rel="noopener noreferrer" className={cls}>{link.label}</a>
  );
}

export default function Footer({ profile, footer, columns }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 py-14 md:py-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
            <p className="mt-1 max-w-sm text-muted">{footer.tagline || profile.role}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] lg:col-span-6 lg:col-start-7">
            {columns.map((c, i) => (
              <div key={i} className="min-w-0">
                <p className="text-sm font-medium text-muted">{c.title}</p>
                <ul className="mt-2">
                  {c.links.map((l, j) => <li key={j}><FooterLink link={l} /></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-6 text-sm text-muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          {footer.note && <span>{footer.note}</span>}
          {footer.showTime && <LocalTime timezone={profile.timezone} className="tabular-nums" />}
          <a href="#main" className="py-1 transition-colors hover:text-fg">Back to top</a>
        </div>
      </div>
      {footer.showWordmark && (
        <div className="select-none overflow-hidden" aria-hidden>
          <Wordmark text={profile.shortName.toUpperCase()} className="text-fg" />
        </div>
      )}
    </footer>
  );
}
