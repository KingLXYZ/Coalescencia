import { test, expect } from '@playwright/test';

test('deve apresentar a página inicial da Coalescência', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Coalescência');

  await expect(page.getByRole('heading', { level: 1, name: 'Coalescência' })).toBeVisible();

  await expect(page.getByText('O tempo em todas as suas nuances.')).toBeVisible();
});
