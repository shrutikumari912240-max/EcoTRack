// Input validation and sanitising: never trust the client.
const str = (v, n = 200) => (typeof v === 'string' ? v.slice(0, n) : '');
const num = v => (v !== null && v !== '' && v !== undefined && Number.isFinite(+v) ? +v : null);
const demo = r => (r.demo ? { demo: 1 } : {});
const clean = {
  records: r => ({ id: num(r.id) ?? Date.now(), date: str(r.date, 10), category: str(r.category, 80), qty: Math.max(0, num(r.qty) ?? 0),
    condition: str(r.condition, 60), age: str(r.age, 60), loc: str(r.loc, 120), weight: num(r.weight), routing: str(r.routing, 60),
    notes: str(r.notes, 500), ...demo(r) }),
  surveys: r => ({ aware: str(r.aware, 30), disposal: str(r.disposal, 80), risk: str(r.risk, 30), barrier: str(r.barrier, 80),
    suggestion: str(r.suggestion, 500), date: str(r.date, 10), ...demo(r) }),
  drives: r => ({ name: str(r.name, 120), date: str(r.date, 10), venue: str(r.venue, 120), lead: str(r.lead, 80),
    type: str(r.type, 60), notes: str(r.notes, 500) })
};
module.exports = { str, num, clean };
