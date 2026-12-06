import crypto from 'node:crypto';
export function promptCacheKey(model, prompt) {
  const norm = prompt.trim().toLowerCase().replace(/\s+/g, ' ');
  return crypto.createHash('sha256').update(`${model}:${norm}`).digest('hex');
}
