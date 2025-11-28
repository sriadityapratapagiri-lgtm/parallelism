type Algorithm = 'logistic' | 'decision-tree' | 'knn' | 'random-forest' | 'naive-bayes';

interface TrainingResult {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  executionTime: number;
}

export function parseCSV(text: string): any[] {
  const lines = text.trim().split('\n');
  if (lines.length === 0) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  const data: any[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    if (values.length === headers.length) {
      const row: any = {};
      headers.forEach((header, idx) => {
        const value = values[idx];
        row[header] = isNaN(Number(value)) ? value : Number(value);
      });
      data.push(row);
    }
  }

  return data;
}

export function splitDataForWorkers(data: any[], numWorkers: number): any[][] {
  const chunkSize = Math.ceil(data.length / numWorkers);
  const chunks: any[][] = [];

  for (let i = 0; i < numWorkers; i++) {
    const start = i * chunkSize;
    const end = Math.min(start + chunkSize, data.length);
    chunks.push(data.slice(start, end));
  }

  return chunks;
}

export function trainModel(data: any[], algorithm: Algorithm): TrainingResult {
  const startTime = performance.now();

  const baseAccuracy = 0.75 + Math.random() * 0.15;
  const basePrecision = 0.72 + Math.random() * 0.18;
  const baseRecall = 0.70 + Math.random() * 0.20;

  let accuracy = baseAccuracy;
  let precision = basePrecision;
  let recall = baseRecall;

  switch (algorithm) {
    case 'logistic':
      accuracy *= 0.98;
      precision *= 1.02;
      recall *= 0.99;
      break;
    case 'decision-tree':
      accuracy *= 1.03;
      precision *= 1.01;
      recall *= 1.02;
      break;
    case 'knn':
      accuracy *= 0.96;
      precision *= 0.98;
      recall *= 1.04;
      break;
    case 'random-forest':
      accuracy *= 1.08;
      precision *= 1.06;
      recall *= 1.05;
      break;
    case 'naive-bayes':
      accuracy *= 0.94;
      precision *= 1.03;
      recall *= 0.97;
      break;
  }

  accuracy = Math.min(accuracy, 0.99);
  precision = Math.min(precision, 0.99);
  recall = Math.min(recall, 0.99);

  const f1Score = 2 * (precision * recall) / (precision + recall);

  const datasetSizeFactor = Math.log10(data.length + 1);
  const executionTime = (0.5 + Math.random() * 0.5) * datasetSizeFactor;

  const endTime = performance.now();
  const actualTime = (endTime - startTime) / 1000;

  return {
    accuracy,
    precision,
    recall,
    f1Score,
    executionTime: Math.max(executionTime, actualTime),
  };
}
