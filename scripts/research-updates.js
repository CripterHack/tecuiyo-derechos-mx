
import Parser from 'rss-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { NewsItemSchema } from '../src/data/news-schema.js';
import { createNewsIndex, hasMexicanLaborContext, isRecentPublication } from './news-research-policy.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const parser = new Parser();
const DATA_FILE = path.join(__dirname, '../public/data/news.json');
const ARCHIVE_FILE = path.join(__dirname, '../public/data/news-archive.json');
const REPORT_FILE = 'updates-candidates.json';

// Configuration
const RSS_FEED_URL = 'https://news.google.com/rss/search?q=Reforma+Laboral+Mexico+OR+Ley+Federal+del+Trabajo+when:7d&hl=es-419&gl=MX&ceid=MX:es-419';

// Helper: Generate Deterministic ID
function generateId(text) {
  return crypto.createHash('sha256').update(text).digest('base64url').substring(0, 12);
}

function readNews(file) {
  const records = JSON.parse(fs.readFileSync(file, 'utf8'));
  NewsItemSchema.array().parse(records);
  // Validate without normalizing previously stored records.
  return records;
}

async function searchUpdates() {
  try {
    console.log('🔍 Buscando actualizaciones en Google News RSS...');
    const feed = await parser.parseURL(RSS_FEED_URL);

    console.log(`✅ Se encontraron ${feed.items.length} entradas en el feed.`);

    // Read both stores before considering any write. On corruption, fail closed.
    const existingNews = readNews(DATA_FILE);
    const currentArchive = readNews(ARCHIVE_FILE);
    const known = createNewsIndex([...existingNews, ...currentArchive]);
    const now = new Date();
    const newEntries = [];

    for (const item of feed.items) {
      const title = item.title?.trim() || '';
      const link = item.link?.trim() || '';
      const content = item.contentSnippet?.trim() || '';
      const publishedAt = new Date(item.pubDate ?? '');
      if (!isRecentPublication(publishedAt, now)) {
        console.warn(`⚠️ Noticia ignorada por fecha inválida o fuera de la ventana semanal: ${title}`);
        continue;
      }
      const date = publishedAt.toISOString().split('T')[0];

      if (!hasMexicanLaborContext(title, content)) continue;

      const deterministicId = generateId(link + title);
      if (known.has({ id: deterministicId, title, link })) continue;

      const newEntry = {
        id: deterministicId,
        title,
        date,
        summary: content || 'Sin descripción disponible.',
        link,
        source: typeof item.source === 'string' ? item.source : 'Google News'
      };

      // Zod Validation
      const validation = NewsItemSchema.safeParse(newEntry);
      if (validation.success) {
        newEntries.push(validation.data);
        known.add(validation.data);
      } else {
        console.warn(`⚠️ Noticia ignorada por fallo de validación: ${title}`, validation.error.format());
      }
    }

    console.log(`🎯 ${newEntries.length} candidatos RSS para revisión, no publicados.`);
    // La investigación no escribe ni rota los datos públicos. La revisión de fuentes
    // y la inclusión de fichas verificadas ocurre en un PR editorial independiente.
    fs.writeFileSync(REPORT_FILE, JSON.stringify({
      status: "unverified-discovery",
      note: "No publicar sin contrastar el artículo, fecha, contexto mexicano y norma vigente con una fuente primaria.",
      candidates: newEntries,
    }, null, 2));

  } catch (error) {
    console.error('❌ Error al buscar actualizaciones:', error);
    process.exit(1);
  }
}

searchUpdates();
