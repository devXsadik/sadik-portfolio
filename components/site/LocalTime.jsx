'use client';
import { useEffect, useState } from 'react';

export default function LocalTime({ timezone = 'Asia/Dhaka', className = '', city = true }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000 * 15);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span className={className}>&nbsp;</span>;
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: timezone }).format(now);
  return (
    <span className={className}>
      {time}{city && <span className="text-muted"> {timezone.split("/").pop().replace(/_/g, " ")}</span>}
    </span>
  );
}
