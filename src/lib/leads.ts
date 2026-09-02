export type LeadKind = "contact" | "subscribe";

export type Lead = {
  id: string;
  kind: LeadKind;
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  message?: string;
  createdAt: string;
};

const KEY = "gus-leads-v1";

export function saveLead(lead: Omit<Lead, "id" | "createdAt">): Lead {
  const next: Lead = {
    ...lead,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const all = listLeads();
  localStorage.setItem(KEY, JSON.stringify([next, ...all]));
  return next;
}

export function listLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Lead[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
