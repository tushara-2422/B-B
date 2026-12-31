import { site } from '@/site.config';

export function Question({ question, answer }: { question: string; answer: string }) {
  return <details name="faq"><summary><span>{question}</span></summary><p>{answer}</p></details>;
}

export default function Faqs({ count }: { count: number }) {
  return (
    <div data-faqs={count}>
      {site.faqs.slice(0, count).map(([q, a]) => <Question key={q} question={q} answer={a} />)}
    </div>
  );
}
