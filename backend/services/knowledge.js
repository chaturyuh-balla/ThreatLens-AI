import { ChatGroq } from '@langchain/groq';
const allowedDomains = ['owasp.org','attack.mitre.org','cisa.gov','nist.gov'];
export async function answerKnowledge(question) {
 if (!process.env.TAVILY_API_KEY) return { answer: 'Knowledge web research is not configured yet. Set TAVILY_API_KEY on the server to enable sourced answers.', sources: [] };
 const response = await fetch('https://api.tavily.com/search', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ api_key: process.env.TAVILY_API_KEY, query: question, search_depth: 'basic', max_results: 6, include_domains: allowedDomains }) });
 if (!response.ok) throw new Error('Knowledge search is temporarily unavailable.');
 const data = await response.json();
 const sources = (data.results || []).filter(r => { try { return allowedDomains.some(d => new URL(r.url).hostname.endsWith(d)); } catch { return false; } }).map(r => ({ title: r.title, url: r.url, content: r.content }));
 if (!sources.length) return { answer: 'I could not find reliable supporting information for this question.', sources: [] };
 const model = new ChatGroq({ apiKey: process.env.GROQ_API_KEY, model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile', temperature: 0.2 });
 const result = await model.invoke(`Answer the cybersecurity education question using only the source snippets. Do not invent facts. Question: ${question}\n${sources.map(s => `${s.title} (${s.url}): ${s.content}`).join('\n')}`);
 return { answer: String(result.content), sources: sources.map(({ title, url }) => ({ title, url })) };
}
