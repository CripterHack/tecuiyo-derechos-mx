
import Parser from 'rss-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { NewsItemSchema } from '../src/data/news-schema.js';
import { appendToArchive, createNewsIndex, hasMexicanLaborContext, isRecentPublication } from './news-research-policy.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const parser = new Parser();
const DATA_FILE = path.join(__dirname, '../public/data/news.json');
const ARCHIVE_FILE = path.join(__dirname, '../public/data/news-archive.json');
const REPORT_FILE = 'updates-report.md';

// Configuration
const RSS_FEED_URL = 'https://news.google.com/rss/search?q=Reforma+Laboral+Mexico+OR+Ley+Federal+del+Trabajo+when:7d&hl=es-419&gl=MX&ceid=MX:es-419';

const MAX_ACTIVE_NEWS = 50;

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

    console.log(`🎯 ${newEntries.length} noticias NUEVAS y válidas.`);

    if (newEntries.length === 0) {
      console.log('No hay actualizaciones nuevas para integrar.');
      return;
    }

    // Merge and Rotate
    const allNews = [...newEntries, ...existingNews];

    // Split Active vs Archive
    const activeNews = allNews.slice(0, MAX_ACTIVE_NEWS);
    const archivedNews = allNews.slice(MAX_ACTIVE_NEWS);

    // Preserve the original archive record for each ID.
    const nextArchive = appendToArchive(currentArchive, archivedNews);
    // Write files only after both candidate datasets pass validation.
    NewsItemSchema.array().parse(activeNews);
    NewsItemSchema.array().parse(nextArchive);
    fs.writeFileSync(ARCHIVE_FILE, JSON.stringify(nextArchive, null, 2));
    fs.writeFileSync(DATA_FILE, JSON.stringify(activeNews, null, 2));
    console.log(`💾 Propuesta preparada: ${activeNews.length} activas, ${nextArchive.length} históricas`);

    // Generate Report
    generateReport(newEntries);

  } catch (error) {
    console.error('❌ Error al buscar actualizaciones:', error);
    process.exit(1);
  }
}

function generateReport(entries) {
  const date = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
  let content = `# 📰 Propuesta de Actualización - ${date}\n\n`;
  content += `Se proponen **${entries.length}** noticias obtenidas por RSS, todavía sin verificar.\n\n`;
  content += 'Antes de fusionar, comprueba el artículo original, su fecha y su relación con México. No presentes propuestas legislativas como normas vigentes.\n\n';
  entries.forEach(item => {
    content += `### ${item.title}\n`;
    content += `- **Fecha**: ${item.date}\n`;
    content += `- **Resumen**: ${item.summary}\n`;
    content += `- [Leer original](${item.link})\n\n`;
  });

  fs.writeFileSync(REPORT_FILE, content);
  console.log(`📄 Reporte generado: ${REPORT_FILE}`);
}

searchUpdates();
