// Everything under /admin is rendered per request so each response gets a
// fresh CSP nonce (see middleware.js), and is never indexed.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: { default: 'Studio', template: '%s · Studio' },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRoot({ children }) {
  return children;
}
