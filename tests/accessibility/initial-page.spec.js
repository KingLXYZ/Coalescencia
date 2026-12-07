import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('a página inicial não deve apresentar violações de acessibilidade detectáveis', async ({
  page,
}) => {
  await page.goto('/');

  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});
