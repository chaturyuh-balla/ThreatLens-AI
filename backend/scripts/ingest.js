
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse';
import { ChromaClient } from 'chromadb';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectDatasetDir = path.resolve(scriptDir, '../../data');
const datasetDir = process.env.DATASET_DIR
  ? path.resolve(scriptDir, '..', process.env.DATASET_DIR)
  : projectDatasetDir;
const collectionName = process.env.CHROMA_COLLECTION || 'threatlens_logs';
const chromaUrl = process.env.CHROMA_URL || 'http://localhost:8000';
const ingestLimit = Math.max(0, Number(process.env.INGEST_LIMIT) || 0);

const files = fs.readdirSync(datasetDir)
  .filter(file => file.toLowerCase().endsWith('.csv'));

if (files.length === 0) {
  throw new Error(`No CSV file found in ${datasetDir}`);
}

const filePath = path.join(datasetDir, files[0]);

console.log(`Reading dataset: ${filePath}`);

const client = new ChromaClient({ path: chromaUrl });

const collection = await client.getOrCreateCollection({
  name: collectionName
});

const batchSize = 100;
let batch = [];
let rowNumber = 0;
let indexedCount = 0;

function normalize(row) {
  return Object.fromEntries(
    Object.entries(row).map(([key, value]) => [
      key.trim().toLowerCase().replace(/[\s-]+/g, '_'),
      value?.trim() || ''
    ])
  );
}

async function saveBatch(rows) {
  if (rows.length === 0) return;

  const startId = rowNumber - rows.length;

  await collection.upsert({
    ids: rows.map((_, index) => `log-${startId + index}`),
    documents: rows.map(row =>
      Object.entries(row)
        .map(([key, value]) => `${key}: ${value}`)
        .join(' | ')
    ),
    metadatas: rows
  });

  indexedCount += rows.length;
  if (indexedCount % 5000 === 0) console.log(`Indexed ${indexedCount} records...`);
}

const parser = fs.createReadStream(filePath).pipe(
  parse({
    columns: true,
    skip_empty_lines: true,
    trim: true,
    bom: true
  })
);

for await (const rawRow of parser) {
  if (ingestLimit && rowNumber >= ingestLimit) break;
  const row = normalize(rawRow);

  if (!row.timestamp && !row.source_ip && !row.log_type && !row.action) {
    continue;
  }

  batch.push(row);
  rowNumber++;

  if (batch.length >= batchSize) {
    await saveBatch(batch);
    batch = [];
  }
}

if (batch.length > 0) {
  await saveBatch(batch);
}

console.log('--------------------------------');
console.log('Dataset indexing completed.');
console.log(`Total records indexed: ${indexedCount}`);
console.log(`ChromaDB collection: ${collectionName}`);
