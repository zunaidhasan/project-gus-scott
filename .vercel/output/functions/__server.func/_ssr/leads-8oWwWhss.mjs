//#region node_modules/.nitro/vite/services/ssr/assets/leads-8oWwWhss.js
var KEY = "gus-leads-v1";
function saveLead(lead) {
	const next = {
		...lead,
		id: crypto.randomUUID(),
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const all = listLeads();
	localStorage.setItem(KEY, JSON.stringify([next, ...all]));
	return next;
}
function listLeads() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
//#endregion
export { saveLead as t };
