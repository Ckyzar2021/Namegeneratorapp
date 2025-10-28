// Simple keyword extractor from a free-form business description
// - lowercases, strips punctuation, removes stopwords
// - ranks by frequency and length weight
// - returns array of keywords (single tokens) in priority order

const STOPWORDS = new Set([
  'the','and','for','with','that','this','from','your','you','our','their','they','them',
  'a','an','of','in','on','at','to','as','by','be','is','are','was','were','it','its',
  'we','us','or','but','if','then','so','about','into','over','under','plus','also',
  'help','helps','helping','make','makes','making','build','building','built','create','creating','created',
  'business','company','startup','brand','service','services','product','products','platform','app','application',
  'online','digital','tech','technology','software','tools','solution','solutions','experience','experiences',
  'people','users','customers','clients','teams','team'
]);

export const extractKeywords = (description, max = 6) => {
  if (!description) return [];
  const text = description
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s]/g, ' ');

  const counts = new Map();
  for (const raw of text.split(/\s+/)) {
    const w = raw.trim();
    if (!w || STOPWORDS.has(w)) continue;
    // crude stemming
    const stem = w.replace(/(ing|ers|er|ies|s)$/,'');
    if (!stem || stem.length < 3) continue;
    const weight = 1 + Math.min(2, stem.length / 6);
    counts.set(stem, (counts.get(stem) || 0) + weight);
  }

  const ranked = Array.from(counts.entries())
    .sort((a,b) => b[1] - a[1])
    .slice(0, max)
    .map(([w]) => w);

  return ranked;
};
