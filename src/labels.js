import { z } from 'zod';

// The app accepts arbitrary label names, each containing a string value.
export function parseLabels(input) {
  const result = z.record(z.string(), z.string()).safeParse(input);
  if (!result.success) {
    const fields = result.error.issues.map(issue => issue.path.join('.'));
    throw new Error(`Invalid labels: ${fields.join(', ')}`);
  }
  return result.data;
}
