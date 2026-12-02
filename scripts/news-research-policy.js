// Conservative discovery filter; this is not verification of a legal claim.
function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

export function hasMexicanLaborContext(title, snippet) {
  const subject = normalize(`${title} ${snippet}`.replace(/<[^>]+>/g, ' '));
  const mexicanContext = /\b(mexico|mexican[oa]s?|ley federal del trabajo|lft|stps|profedet|conasami)\b/u;
  const laborContext = /\b(laboral(?:es)?|trabajo|trabajador(?:es|as|a)?|vacaciones|aguinaldo|jornada|salarios?|sueldos?|empleo|empleadores?)\b/u;
  return mexicanContext.test(subject) && laborContext.test(subject);
}

export function isRecentPublication(value, now = new Date()) {
  const age = now.getTime() - value.getTime();
  return Number.isFinite(age) && age >= 0 && age <= 7 * 24 * 60 * 60 * 1000;
}

export function createNewsIndex(records) {
  const ids = new Set();
  const links = new Set();
  const titles = new Set();
  const index = {
    has(record) {
      return ids.has(record.id) || links.has(record.link) || titles.has(normalize(record.title));
    },
    add(record) {
      ids.add(record.id);
      links.add(record.link);
      titles.add(normalize(record.title));
    },
  };
  records.forEach(record => index.add(record));
  return index;
}

export function appendToArchive(existingArchive, displacedNews) {
  // Historical records are immutable; first observation wins even if the RSS
  // publisher changes a date or the item appears again in the feed.
  const ids = new Set(existingArchive.map(entry => entry.id));
  const result = [...existingArchive];
  for (const entry of displacedNews) {
    if (ids.has(entry.id)) continue;
    result.push(entry);
    ids.add(entry.id);
  }
  return result;
}
