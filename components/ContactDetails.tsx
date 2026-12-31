import { site } from '@/site.config';

const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, '')}`;

export function PhoneLinks() {
  return (
    <>
      <a href={tel(site.phone)} style={{ whiteSpace: 'nowrap' }}>{site.phone}</a>
      {site.phone2 && (
        <>
          <span className="or-call"> / </span>
          <a href={tel(site.phone2)} style={{ whiteSpace: 'nowrap' }}>{site.phone2}</a>
        </>
      )}
    </>
  );
}

export function EmailLink() {
  const [user, domain] = site.email.split('@');
  return <a href={`mailto:${site.email}`}>{user}<wbr />@{domain}</a>;
}
