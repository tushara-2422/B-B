import Image from 'next/image';
import { company, projectTypes, services, type NavItem } from '@/lib/navigation';
import { rising } from '@/lib/photos';
import logo from '@/public/images/logo.png';
import { site } from '@/site.config';
import { EmailLink, PhoneLinks } from './ContactDetails';
import NavLinks from './NavLinks';
import ReachForm from './ReachForm';

const Column = ({ title, items }: { title: string; items: NavItem[] }) => (
  <nav aria-label={title}><h2>{title}</h2><NavLinks items={items} /></nav>
);

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer>
      <div className="sky">
        <div className="last">
          <p className="motto">From bare land<br />to a finished home.</p>
          <ReachForm />
        </div>
        <div className="rising">
          {rising.map((stage, i) => (
            <Image key={stage.src} src={stage} alt="" sizes={i === rising.length - 1 ? '(min-width: 601px) 29vw, 100vw' : '(min-width: 601px) 19vw, 25vw'} />
          ))}
        </div>
      </div>
      <div className="base">
        <div className="cols">
          <div className="call">
            <span className="sign"><Image src={logo} alt={`${site.name} ${site.tagline}`} sizes="150px" /></span>
            <h2>Contact</h2>
            <p className="big"><PhoneLinks /></p>
            <p><EmailLink /></p>
            <p>{site.address}</p>
            <p>{site.hours}</p>
            {social.map(([name, url]) => <p key={name}><a href={url}>{name}</a></p>)}
          </div>
          <Column title="Company" items={company} />
          <Column title="Services" items={services} />
          <Column title="Types" items={projectTypes} />
        </div>
      </div>
    </footer>
  );
}
