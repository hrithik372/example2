let sequence = 0;

/**
 * Generates a collision-resistant local identifier without external dependencies.
 */
export function generateId(prefix: string): string {
  sequence = (sequence + 1) % 0xffff;
  const timestamp = Date.now().toString(36);
  const seqPart = sequence.toString(36).padStart(3, '0');
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${timestamp}-${seqPart}-${randomPart}`;
}
