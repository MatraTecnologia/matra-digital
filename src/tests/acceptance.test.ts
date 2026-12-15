import { describe, it } from 'vitest';
import { TESTS } from './suite';
describe('Aceitação Matra Digital', () => {
  for (const t of TESTS) it(`[${t.group}] ${t.name}`, () => { t.run(); });
});
