import PDFDocument from 'pdfkit';
export function makeReport({ user, investigation, records }) {
 return new Promise(resolve => {
  const doc = new PDFDocument({ size: 'LETTER', margin: 42, info: { Title: 'ThreatLens AI Investigation Report' } });
  const chunks = []; doc.on('data', c => chunks.push(c)); doc.on('end', () => resolve(Buffer.concat(chunks)));
  doc.fontSize(19).fillColor('#126c7a').text('ThreatLens AI', { continued: true }).fontSize(10).fillColor('#526575').text('  |  Investigation report');
  doc.moveDown(0.7).fontSize(9).fillColor('#333');
  const s = investigation.stats || {};
  doc.text(`Report date: ${new Date().toLocaleString()}`).moveDown(0.5);
  doc.fontSize(11).text('Original query', { underline: true }).fontSize(9).text(investigation.query, { height: 44, ellipsis: true });
  doc.moveDown(0.5).fontSize(11).text('Investigation summary', { underline: true }).fontSize(9).text(investigation.response.summary || 'No summary available.', { height: 88, ellipsis: true });
  doc.moveDown(0.5).fontSize(11).text('Threat statistics', { underline: true }).fontSize(9).text(s.threatPercentage == null ? 'No percentage calculated: no matching records.' : `${s.threatPercentage}% (${(s.suspicious || 0) + (s.malicious || 0)} of ${s.total} retrieved records labelled suspicious or malicious). This is not the probability of a network-wide attack.`);
  if (investigation.response.measures?.length) { doc.moveDown(0.5).fontSize(11).text('Preventive measures', { underline: true }).fontSize(9).text(investigation.response.measures.slice(0,4).join('\n• '), { height: 62, ellipsis: true }); }
  doc.moveDown(0.5).fontSize(11).text('Supporting evidence', { underline: true }).fontSize(8).text(records.slice(0,4).map(r => `${r.timestamp || 'Time unavailable'} | ${r.event_type || r.log_type || 'Event'} | ${r.source_ip || 'IP unavailable'} | ${r.threat_label || 'Label unavailable'}`).join('\n'), { height: 66, ellipsis: true });
  doc.fontSize(8).fillColor('#667').text('Harm percentage: Not calculated; no defined harm measure was available. Accuracy: Not yet evaluated.', 42, 735, { width: 520 });
  doc.end();
 });
}
