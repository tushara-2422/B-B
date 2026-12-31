/* What the visitor has typed so far, kept in this browser tab only. It carries answers between the estimator, the footer and the site visit form. */
export type FieldId = 'visit-name' | 'visit-type' | 'visit-place' | 'visit-phone' | 'visit-note';

export type Draft = {
  fields?: Partial<Record<FieldId, string>>;
  sheet?: [area: number, plan: number][];
  misc?: number;
  plan?: number | null;
  note?: string;
};

const KEY = 'draft';

export function readDraft(): Draft {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '') || {};
  } catch {
    return {};
  }
}

export function saveDraft(change: Draft) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...readDraft(), ...change }));
  } catch {
    // Storage can be blocked. The pages still work, they just forget.
  }
}

export const saveField = (id: FieldId, value: string) => saveDraft({ fields: { ...readDraft().fields, [id]: value } });

/* The plan list tells the estimator on the same page which plan was chosen. */
const PLAN_EVENT = 'choose-plan';

export const choosePlan = (plan: number) => window.dispatchEvent(new CustomEvent<number>(PLAN_EVENT, { detail: plan }));

export function onPlanChosen(fn: (plan: number) => void) {
  const listen = (e: Event) => fn((e as CustomEvent<number>).detail);
  window.addEventListener(PLAN_EVENT, listen);
  return () => window.removeEventListener(PLAN_EVENT, listen);
}
