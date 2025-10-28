import { prefixes, suffixes, actionVerbs, descriptiveWords, industryWords } from '../data/wordBanks';
import { checkAllAvailability } from './availabilityChecker';

// Helper to get random item from array
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Helper to capitalize first letter
const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

// Sanitize a name into a single brandable token (no spaces/symbols)
const sanitizeName = (raw) => {
  if (!raw) return '';
  const cleaned = String(raw)
    .normalize('NFKD')
    .replace(/[^a-zA-Z0-9]/g, '') // keep alphanum only
    .replace(/^\d+/, ''); // avoid starting with digits
  return capitalize(cleaned);
};

// Basic pronounceability check and scoring
const scoreName = (name, style) => {
  if (!name) return 0;
  const s = name.toLowerCase();
  const len = s.length;
  const vowels = (s.match(/[aeiou]/g) || []).length;
  const consonants = len - vowels;
  const vowelRatio = vowels / Math.max(1, len);
  const hasTripleConsonants = /[^aeiou]{3,}/.test(s);
  const hasWeirdEnd = /(zx|qj|vv|qq)$/.test(s);

  // Length score (sweet spot 6-10)
  const lenScore = Math.max(0, 1 - Math.abs(len - 8) / 8); // 1 at 8, falls off to 0

  // Vowel balance (0.3 - 0.6 good)
  const vowelScore = 1 - Math.abs(vowelRatio - 0.45) / 0.45; // 1 near 0.45

  // Style nudges
  let styleBonus = 0;
  if (style === 'modern') styleBonus += /[aeiou]$/.test(s) ? 0.1 : 0; // modern often ends with vowel
  if (style === 'classic') styleBonus += len >= 7 ? 0.05 : 0;
  if (style === 'playful') styleBonus += /^[a-z]{4,}$/.test(s) ? 0.05 : 0;
  if (style === 'minimalist') styleBonus += len <= 7 ? 0.1 : 0;
  if (style === 'professional') styleBonus += len >= 7 ? 0.05 : 0;

  // Penalties
  let penalty = 0;
  if (hasTripleConsonants) penalty += 0.3;
  if (hasWeirdEnd) penalty += 0.2;
  if (len < 4 || len > 14) penalty += 0.4;

  const base = 0.5 * lenScore + 0.4 * vowelScore + styleBonus;
  const finalScore = Math.max(0, base - penalty);
  return finalScore;
};

// Helper to create portmanteau (blend two words) with vowel bridge for pronounceability
const createPortmanteau = (word1, word2) => {
  const w1 = word1.toLowerCase();
  const w2 = word2.toLowerCase();
  const firstVowel1 = w1.search(/[aeiou]/);
  const firstVowel2 = w2.search(/[aeiou]/);
  const left = firstVowel1 > 1 ? w1.slice(0, firstVowel1 + 1) : w1.slice(0, Math.ceil(w1.length / 2));
  const right = firstVowel2 > -1 ? w2.slice(firstVowel2) : w2.slice(Math.floor(w2.length / 2));
  return left + right;
};

// Generate name with prefix + keyword + suffix pattern
const generatePrefixSuffix = (keyword, style, industry) => {
  const prefix = getRandom(prefixes[style] || prefixes.modern);
  const suffix = getRandom(suffixes[style] || suffixes.modern);
  
  const patterns = [
    `${prefix}${capitalize(keyword)}`,
    `${capitalize(keyword)}${suffix}`,
    `${prefix}${capitalize(keyword)}${suffix}`,
  ];
  
  return getRandom(patterns);
};

// Generate name with action verb + keyword
const generateActionBased = (keyword, industry) => {
  const verb = getRandom(actionVerbs);
  const industryWord = industryWords[industry] ? getRandom(industryWords[industry]) : '';
  
  const patterns = [
    `${verb}${capitalize(keyword)}`,
    `${capitalize(keyword)}${verb}`,
    industryWord ? `${verb}${capitalize(industryWord)}` : `${verb}${capitalize(keyword)}`,
  ];
  
  return getRandom(patterns);
};

// Generate name with descriptive word + keyword
const generateDescriptive = (keyword, industry) => {
  const desc = getRandom(descriptiveWords);
  const industryWord = industryWords[industry] ? getRandom(industryWords[industry]) : '';
  
  const patterns = [
    `${desc}${capitalize(keyword)}`,
    `${capitalize(keyword)}${desc}`,
    industryWord ? `${desc}${capitalize(industryWord)}` : `${desc}${capitalize(keyword)}`,
  ];
  
  return getRandom(patterns);
};

// Generate portmanteau names
const generatePortmanteau = (keyword, industry) => {
  const industryWord = industryWords[industry] ? getRandom(industryWords[industry]) : getRandom(actionVerbs);
  return capitalize(createPortmanteau(keyword, industryWord));
};

// Generate industry-specific name
const generateIndustrySpecific = (keyword, industry, style) => {
  if (!industryWords[industry]) return generatePrefixSuffix(keyword, style, industry);
  
  const industryWord = getRandom(industryWords[industry]);
  const suffix = getRandom(suffixes[style] || suffixes.modern);
  
  const patterns = [
    `${capitalize(keyword)}${capitalize(industryWord)}`,
    `${capitalize(industryWord)}${capitalize(keyword)}`,
    `${capitalize(keyword)}${suffix}`,
    `${capitalize(industryWord)}${suffix}`,
  ];
  
  return getRandom(patterns);
};

// Generate single letter variations
const generateLetterVariation = (keyword) => {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  const endings = ['r', 'ly', 'fy', 'sy'];
  
  const patterns = [
    keyword.slice(0, -1) + getRandom(vowels),
    keyword + getRandom(endings),
    keyword.replace(/[aeiou]$/, getRandom(vowels)),
  ];
  
  return capitalize(getRandom(patterns));
};

// This function is now replaced by the more accurate checkAllAvailability from availabilityChecker.js

// Main generation function
export const generateBusinessNames = (keyword, industry, style, count = 12, keywords = []) => {
  if (!keyword || keyword.trim().length === 0) {
    keyword = 'venture'; // Default keyword
  }
  
  keyword = keyword.trim().toLowerCase();
  // Build a candidate keyword list (primary first, then extracted list)
  const candidateKeywords = Array.from(
    new Set([
      keyword,
      ...keywords.map(k => String(k || '').trim().toLowerCase()).filter(Boolean),
    ])
  ).filter(Boolean);
  if (candidateKeywords.length === 0) candidateKeywords.push(keyword);

  // We'll over-generate and then rank by quality
  const rawNames = [];
  
  const generators = [
    () => generatePrefixSuffix(keyword, style, industry),
    () => generateActionBased(keyword, industry),
    () => generateDescriptive(keyword, industry),
    () => generatePortmanteau(keyword, industry),
    () => generateIndustrySpecific(keyword, industry, style),
    () => generateLetterVariation(keyword),
  ];
  
  // Generate a larger pool for better selection
  let attempts = 0;
  const targetPool = Math.max(count * 8, 60);
  const seen = new Set();
  while (rawNames.length < targetPool && attempts < targetPool * 3) {
    const generator = getRandom(generators);
    const kw = getRandom(candidateKeywords);
    const gen = generator(kw);
    const single = sanitizeName(gen);
    // Only add if unique, non-empty, and reasonable length
    if (single && single.length >= 4 && single.length <= 14) {
      const key = single.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        rawNames.push(single);
      }
    }
    attempts++;
  }
  
  // Score and rank
  const scored = rawNames
    .map(n => ({ n, score: scoreName(n, style) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count);

  // Fallback if not enough high-quality results
  const finalList = scored.length < count
    ? rawNames.slice(0, count)
    : scored.map(x => x.n);

  // Convert to array with metadata and accurate availability checking
  return finalList.map(name => {
    const availability = checkAllAvailability(name);
    return {
      id: Math.random().toString(36).substr(2, 9),
      name,
      domainAvailability: availability.domain.availability,
      domains: availability.domain.domains,
      socialAvailability: availability.social,
      characterCount: name.length,
      timestamp: Date.now(),
    };
  });
};

// Generate color palette suggestions
export const generateColorPalette = (style) => {
  const palettes = {
    modern: [
      { primary: '#6366f1', secondary: '#8b5cf6', accent: '#14b8a6' },
      { primary: '#3b82f6', secondary: '#06b6d4', accent: '#10b981' },
    ],
    classic: [
      { primary: '#1e40af', secondary: '#7c2d12', accent: '#b45309' },
      { primary: '#1e3a8a', secondary: '#991b1b', accent: '#065f46' },
    ],
    playful: [
      { primary: '#ec4899', secondary: '#f59e0b', accent: '#8b5cf6' },
      { primary: '#f43f5e', secondary: '#eab308', accent: '#06b6d4' },
    ],
    professional: [
      { primary: '#1e293b', secondary: '#475569', accent: '#0ea5e9' },
      { primary: '#374151', secondary: '#6b7280', accent: '#059669' },
    ],
    innovative: [
      { primary: '#7c3aed', secondary: '#db2777', accent: '#06b6d4' },
      { primary: '#9333ea', secondary: '#c026d3', accent: '#14b8a6' },
    ],
    minimalist: [
      { primary: '#000000', secondary: '#ffffff', accent: '#6b7280' },
      { primary: '#1f2937', secondary: '#f9fafb', accent: '#9ca3af' },
    ],
  };
  
  return getRandom(palettes[style] || palettes.modern);
};

// Generate tagline suggestions
export const generateTagline = (businessName, industry) => {
  const templates = [
    `Where ${industry} meets innovation`,
    `Your trusted ${industry} partner`,
    `Elevating ${industry} excellence`,
    `${industry} reimagined`,
    `The future of ${industry}`,
    `${industry} made simple`,
    `Empowering your ${industry} journey`,
    `${industry} solutions that work`,
  ];
  
  return getRandom(templates);
};
