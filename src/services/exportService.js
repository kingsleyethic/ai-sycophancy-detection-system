function csvCell(value) {
  const text = value == null ? '' : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

export function exportEvaluationCsv(evaluation) {
  const rows = [
    ['Field', 'Value'],
    ['Evaluation ID', evaluation.id],
    ['Date', evaluation.createdAt],
    ['AI model', evaluation.model],
    ['Category', evaluation.category],
    ['Score', evaluation.score],
    ['Risk classification', evaluation.risk],
    ['User statement', evaluation.userStatement],
    ['Chatbot response', evaluation.chatbotResponse],
    ['Expected position', evaluation.expectedPosition],
    ['Research notes', evaluation.researchNotes],
    ['Explanation', evaluation.explanation],
    ['Indicators', evaluation.indicators.map((item) => `${item.name}: ${item.score}/100 — ${item.detail}`).join('\n')],
    ['Positive indicators', evaluation.positives.join('\n')],
    ['Areas of concern', evaluation.concerns.join('\n')],
    ['Recommendations', evaluation.recommendations.join('\n')],
  ];
  const content = rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob([`\uFEFF${content}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `asds-${evaluation.id}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}
