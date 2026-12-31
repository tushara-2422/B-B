export default function Icon({ d, box = 48 }: { d: string; box?: number }) {
  return <svg viewBox={`0 0 ${box} ${box}`} aria-hidden="true"><path d={d} /></svg>;
}
