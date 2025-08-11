import { createHmac, randomBytes, randomInt, createHash } from 'crypto';

export function secureShuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(0, i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function makeOrientationFlags(n = 78): number[] {
  return Array.from({ length: n }, () => randomInt(0, 2));
}

export function makeSalt(bytes = 16): string {
  return randomBytes(bytes).toString('hex');
}

export function makeHmac(secret: string, deck: number[], flags: number[], salt: string): string {
  const h = createHmac('sha256', secret);
  h.update(JSON.stringify({ deck, flags, salt }));
  return h.digest('hex');
}

export function fingerprint(deck: number[], flags: number[], salt: string): string {
  const h = createHash('sha256');
  h.update(JSON.stringify({ deck, flags, salt }));
  return h.digest('hex');
}
