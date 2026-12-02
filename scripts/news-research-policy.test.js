import { describe, expect, it } from 'vitest';
import { appendToArchive, createNewsIndex, hasMexicanLaborContext, isRecentPublication } from './news-research-policy.js';

describe('weekly news research policy', () => {
  it('requires explicit Mexican and labor context', () => {
    expect(hasMexicanLaborContext('Reforma laboral de Milei en Argentina', '')).toBe(false);
    expect(hasMexicanLaborContext('Resultados deportivos en México', '')).toBe(false);
    expect(hasMexicanLaborContext('Jornada de trabajo en MÉXICO', '')).toBe(true);
    expect(hasMexicanLaborContext('Reforma a la Ley Federal del Trabajo', '')).toBe(true);
    expect(hasMexicanLaborContext('Reforma laboral', 'Información de la STPS')).toBe(true);
  });

  it('rejects invalid, future and stale RSS timestamps', () => {
    const now = new Date('2026-12-01T14:00:00Z');
    expect(isRecentPublication(new Date('2026-11-24T14:00:00Z'), now)).toBe(true);
    expect(isRecentPublication(new Date('2026-11-24T13:59:59Z'), now)).toBe(false);
    expect(isRecentPublication(new Date('2026-12-01T14:00:01Z'), now)).toBe(false);
    expect(isRecentPublication(new Date('invalid'), now)).toBe(false);
  });

  it('recognizes active, archived and same-batch duplicates without changing records', () => {
    const active = { id: 'a', link: 'https://example.com/a', title: 'Jornada en México' };
    const archived = { id: 'b', link: 'https://example.com/b', title: 'Salarios en México' };
    const index = createNewsIndex([active, archived]);
    expect(index.has({ ...active, id: 'new' })).toBe(true);
    expect(index.has({ ...archived, link: 'https://example.com/other' })).toBe(true);
    expect(index.has({ id: 'x', link: 'https://example.com/x', title: ' SALARIOS EN MEXICO ' })).toBe(true);
    const next = { id: 'c', link: 'https://example.com/c', title: 'Aguinaldo' };
    expect(index.has(next)).toBe(false);
    index.add(next);
    expect(index.has(next)).toBe(true);
  });

  it('does not overwrite an archived publication or discard a displaced distinct ID', () => {
    const archived = { id: 'a', date: '2026-09-22', link: 'https://example.com/a', title: 'Histórica' };
    const changed = { ...archived, date: '2026-10-21' };
    const distinct = { ...archived, id: 'b' };
    expect(appendToArchive([archived], [changed, distinct, distinct])).toEqual([archived, distinct]);
  });
});
