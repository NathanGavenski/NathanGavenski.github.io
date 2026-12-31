import data from '../assets/publications.json';

export const PUBLICATION_KINDS = ['all', 'conference', 'journal', 'workshop', 'review', 'thesis'];

function kindOf(publication) {
  const tags = publication.tags || [];
  const venue = (publication.conference || '').toLowerCase();
  if (tags.includes('thesis')) return 'thesis';
  if (venue.startsWith('under review') || tags.includes('preprint')) return 'review';
  if (tags.includes('workshop')) return 'workshop';
  if (tags.includes('journal')) return 'journal';
  return 'conference';
}

function yearOf(publication) {
  const fromLabel = String(publication.year || '').match(/\b(?:19|20)\d{2}\b/);
  if (fromLabel) return Number(fromLabel[0]);
  const fromBibtex = (publication.bibtex || '').match(/year\s*=\s*[{"']?((?:19|20)\d{2})/i);
  return fromBibtex ? Number(fromBibtex[1]) : null;
}

// The "year" field holds a short venue label such as "AAMAS 2027"; a bare year adds nothing.
function venueLabelOf(publication) {
  const label = String(publication.year || '').trim();
  return /[a-z]/i.test(label) ? label : null;
}

export const publications = data.publications.map((publication) => ({
  ...publication,
  title: publication.title.trim(),
  tags: publication.tags || [],
  kind: kindOf(publication),
  yearNumber: yearOf(publication),
  venueLabel: venueLabelOf(publication),
}));

export function findByTitles(prefixes) {
  return prefixes
    .map((prefix) => publications.find((publication) => publication.title.startsWith(prefix)))
    .filter(Boolean);
}
