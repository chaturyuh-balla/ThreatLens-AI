import { ChromaClient, DefaultEmbeddingFunction } from 'chromadb';
import { ChatGroq } from '@langchain/groq';

const embeddingFunction = new DefaultEmbeddingFunction();
const readableText = value => String(value ?? '').replace(/\\{2,}/g, '\\');

export async function retrieve(question) {
 if (!process.env.CHROMA_URL) return [];
 try {
  const client = new ChromaClient({ path: process.env.CHROMA_URL });
  const collection = await client.getCollection({ name: process.env.CHROMA_COLLECTION || 'threatlens_logs', embeddingFunction });
  const result = await collection.query({ queryTexts: [question], nResults: 40 });
  return (result.metadatas?.[0] || []).map((metadata, i) => ({ ...metadata, id: result.ids?.[0]?.[i], document: result.documents?.[0]?.[i] })).filter(Boolean);
 } catch (error) {
  console.error('Threat log retrieval failed:', error);
  throw new Error('Could not search the threat log collection. Check that ChromaDB is running and its collection is indexed.');
 }
}
export function statsFor(records) {
 const labels = records.map(r => String(r.threat_label ?? r.threatLabel ?? '').toLowerCase());
 const benign = labels.filter(x => x === 'benign').length;
 const suspicious = labels.filter(x => x === 'suspicious').length;
 const malicious = labels.filter(x => x === 'malicious').length;
 const unknown = labels.length - benign - suspicious - malicious;
 return { total: records.length, benign, suspicious, malicious, unknown, threatPercentage: records.length ? Math.round(((suspicious + malicious) / records.length) * 100) : null };
}
export async function investigate(question, designation, records) {
 if (!records.length) return { summary: 'No matching records were found for this query in the available dataset.', measures: [], relatedQuestions: ['What security events are available for investigation?', 'How can I reduce suspicious login activity?'] };
 if (!process.env.GROQ_API_KEY) return { summary: 'Relevant records were retrieved. Configure GROQ_API_KEY to enable evidence-grounded narrative analysis.', measures: [], relatedQuestions: [] };
 try {
  const model = new ChatGroq({ apiKey: process.env.GROQ_API_KEY, model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile', temperature: 0.15 });
  const evidence = records.slice(0, 25).map(r => JSON.stringify(r)).join('\n');
  const prompt = `You are a cybersecurity investigation assistant. Use only the evidence supplied. Never invent findings. Distinguish facts and inference. Tailor technical depth for ${designation}. Write concise, readable prose. Do not include JSON escape notation or repeated backslashes in prose; preserve a path only when it is present in the evidence. Return JSON with summary (string), measures (array of strings), relatedQuestions (array of strings), attackType (string or null). User question: ${question}\nEvidence records:\n${evidence}`;
  const response = await model.invoke(prompt);
  try {
   const parsed = JSON.parse(String(response.content).replace(/^```json\s*|\s*```$/g, ''));
   if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    return {
     ...parsed,
     summary: readableText(parsed.summary),
     measures: Array.isArray(parsed.measures) ? parsed.measures.map(readableText) : [],
     relatedQuestions: Array.isArray(parsed.relatedQuestions) ? parsed.relatedQuestions.map(readableText) : []
    };
   }
   return { summary: readableText(response.content), measures: [], relatedQuestions: [], attackType: null };
  }
  catch { return { summary: readableText(response.content), measures: [], relatedQuestions: [], attackType: null }; }
 } catch (error) {
  console.error('Threat narrative generation failed:', error);
  return { summary: 'Relevant log records were retrieved, but AI narrative analysis is unavailable. Review the supporting evidence and try again later.', measures: [], relatedQuestions: [], attackType: null };
 }
}
export function correlate(records) {
 return records.slice().sort((a,b) => String(a.timestamp || '').localeCompare(String(b.timestamp || ''))).map((record, index, all) => ({ ...record, relationship: index && record.source_ip && all[index-1].source_ip === record.source_ip ? 'Same source IP as previous event' : 'Retrieved event' }));
}
