import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import SmoothScroll from '@/components/site/SmoothScroll';
import { getSite } from '@/lib/content';

export default async function SiteLayout({ children }) {
  const { profile, socials } = await getSite();
  return (
    <div className="grain">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <SmoothScroll />
      <Header name={profile.name} shortName={profile.shortName} timezone={profile.timezone} available={profile.available} />
      <main id="main">{children}</main>
      <Footer profile={profile} socials={socials} />
    </div>
  );
}
