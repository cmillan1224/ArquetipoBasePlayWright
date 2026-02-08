import { test, expect } from '@playwright/test';

test.describe('Navegación básica', () => {
  test('debe abrir el navegador y navegar a la página', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Google/);
  });
});
