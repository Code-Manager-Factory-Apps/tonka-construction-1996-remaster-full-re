import { expect, test } from '@playwright/test';

const modules = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
  51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63, 64, 65, 66, 67, 68, 71, 81, 91];

test('boots into original title and completes the full module/certificate tour', async ({ page }) => {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  const badResponses: string[] = [];
  const externalRequests: string[] = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('response', response => { if (response.status() === 404) badResponses.push(response.url()); });
  page.on('request', request => {
    if (new URL(request.url()).origin !== new URL(page.url()).origin && !request.url().startsWith('about:')) {
      externalRequests.push(request.url());
    }
  });

  await page.goto('/');
  await expect(page.locator('#game')).toBeVisible();
  await expect(page.getByTestId('screen-title')).toBeVisible();
  await expect(page.getByTestId('module-id')).toHaveText('title');
  await page.screenshot({ path: 'qa-gallery/hero-title.png', fullPage: true });

  await page.getByRole('button', { name: /start|sign in/i }).click();
  await expect(page.getByTestId('module-id')).toHaveText('15');
  await page.getByRole('button', { name: /continue|punch in/i }).click();
  await expect(page.getByTestId('module-id')).toHaveText('13');
  await page.getByRole('textbox', { name: /name/i }).fill('Test Builder');
  await page.getByRole('button', { name: /ok|continue/i }).click();
  await expect(page.getByTestId('module-id')).toHaveText('10');

  for (const id of modules) {
    await page.getByTestId(`navigate-module-${id}`).click();
    await expect(page.getByTestId('module-id')).toHaveText(String(id).padStart(2, '0'));
    await page.screenshot({ path: `qa-gallery/module-${String(id).padStart(2, '0')}.png`, fullPage: true });
    if (id >= 1 && id <= 9) {
      const task = page.getByTestId('complete-site-task');
      await expect(task).toBeVisible();
      await task.click();
      const certificate = id === 7 || id === 8 || id === 9 ? 67 : 60 + id;
      await expect(page.getByTestId('module-id')).toHaveText(String(certificate));
      await page.getByTestId('certificate-continue').click();
    }
  }

  for (const certificate of [61, 62, 63, 64, 65, 66, 67]) {
    await expect(page.getByTestId(`earned-certificate-${certificate}`)).toBeVisible();
  }
  await page.getByTestId('complete-master-builder').click();
  await expect(page.getByTestId('module-id')).toHaveText('68');
  await expect(page.getByTestId('earned-certificate-68')).toBeVisible();
  await page.screenshot({ path: 'qa-gallery/module-68-finale.png', fullPage: true });
  await page.getByTestId('certificate-continue').click();

  await page.reload();
  await expect(page.getByTestId('player-name')).toHaveText('Test Builder');
  await expect(page.getByTestId('stamped-sites')).toContainText('9');
  const bodyText = (await page.locator('body').innerText()).toLowerCase();
  for (const phrase of ['big jobs. brilliant builds.', 'sunshine building co.', 'every click moves the job forward']) {
    expect(bodyText).not.toContain(phrase);
  }
  expect(pageErrors, 'uncaught page errors').toEqual([]);
  expect(consoleErrors, 'console errors').toEqual([]);
  expect(badResponses, '404 responses').toEqual([]);
  expect(externalRequests, 'external requests').toEqual([]);
});
