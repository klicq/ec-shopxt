import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try { localStorage.setItem('casa-velora.tour.v1', 'dismissed'); } catch { /* Private mode */ }
  });
});
const closeDialog = async (page: Page) =>
  page
    .getByRole('dialog')
    .getByRole('button', { name: 'Chiudi', exact: true })
    .click();
test('complete shopping journey: browse, filter, search, variant, basket, discount, persistence, language and checkout', async ({
  page,
}) => {
  const errors: string[] = [];
  const external: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (
      !['GET', 'HEAD'].includes(r.method()) ||
      (!r.url().startsWith((process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000') + '/') &&
       !r.url().startsWith('data:'))
    )
      external.push(r.url());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'L’arte diabitare.',
  );
  await page
    .getByRole('link', { name: 'Scopri tutti i prodotti', exact: true })
    .click();
  await expect(page).toHaveURL(/\/shop\//);
  await page
    .locator('.filter-sidebar')
    .getByLabel('Categoria', { exact: true })
    .selectOption('lighting');
  await page.getByLabel('Prezzo massimo (€)').first().fill('500');
  await page.getByLabel('Ordina per').selectOption('low');
  await expect(page.locator('.product-card')).toHaveCount(4);
  await expect(page.locator('.product-card').first()).toHaveAttribute(
    'data-product-id',
    'p16',
  );
  await expect(page).toHaveURL(/category=lighting/);
  await page
    .getByRole('button', { name: 'Cerca', exact: true })
    .first()
    .click();
  await page
    .getByRole('dialog')
    .getByRole('textbox', { name: 'Cerca', exact: true })
    .fill('modulo');
  await page
    .getByRole('dialog')
    .getByRole('link', { name: /Divano Modulo/ })
    .click();
  await expect(page).toHaveURL(/product\/modulo-sofa/);
  await page.getByRole('button', { name: 'Noce caldo', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'Noce caldo', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await page
    .getByRole('button', { name: 'Aggiungi alla selezione', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog')).toContainText('Noce caldo');
  await page
    .getByRole('dialog')
    .getByRole('link', { name: 'Rivedi la selezione' })
    .click();
  await expect(page).toHaveURL(/\/cart\//);
  await expect(page.locator('main h1')).toHaveText('La tua selezione');
  await page
    .getByRole('button', { name: 'Aumenta quantità', exact: true })
    .click();
  await expect(page.locator('.quantity output')).toHaveText('2');
  await page.getByLabel('Codice promozionale').fill('SHOPXT10');
  await page.getByRole('button', { name: 'Applica', exact: true }).click();
  await expect(page.getByTestId('grand-total')).toContainText(/4[.\s]?482,00/);
  await page.reload();
  await expect(page.locator('.quantity output')).toHaveText('2');
  await expect(page.locator('.basket-items')).toContainText('Noce caldo');
  await page.getByLabel('Codice promozionale').fill('SHOPXT10');
  await page.getByRole('button', { name: 'Applica', exact: true }).click();
  await page.locator('header .xt-trigger').click();
  await page.getByRole('menuitemradio', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.quantity output')).toHaveText('2');
  await expect(page.getByTestId('grand-total')).toContainText('4,482.00');
  await page
    .getByRole('link', { name: 'Continue to checkout', exact: true })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Your new space.' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.locator('main').getByRole('alert')).toHaveText(
    'Please check the highlighted fields.',
  );
  for (const [label, value] of Object.entries({
    'First name': 'Alex',
    'Last name': 'Esempio',
    Email: 'alex@example.com',
    Address: 'Via Esempio 12',
    City: 'Milano',
    'Postal code': '20100',
  }))
    await page.getByLabel(label, { exact: true }).fill(value);
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByRole('radio', { name: /Express/ }).check();
  await expect(page.getByTestId('grand-total')).toContainText('4,571.00');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page
    .getByRole('button', { name: 'Finish simulation', exact: true })
    .click();
  await expect(page).toHaveURL(/order-confirmation/);
  await expect(
    page.getByText('Simulation complete. No order was placed or payment taken.'),
  ).toBeVisible();
  await expect(page.getByTestId('grand-total')).toContainText('4,571.00');
  await expect(
    page.getByRole('button', { name: 'Your selection (0)' }),
  ).toBeVisible();
  const storage = await page.evaluate(() => JSON.stringify(localStorage));
  expect(storage).not.toContain('alex@example.com');
  expect(storage).not.toContain('Via Esempio');
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});
test('wishlist add/remove/move/clear and reset preserve unrelated browser storage', async ({
  page,
}) => {
  await page.goto('/product/arco-lounge-chair/');
  await page
    .getByRole('button', { name: 'Salva nei preferiti', exact: true })
    .click();
  await page.getByRole('link', { name: 'Preferiti (1)', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(1);
  await page
    .getByRole('button', { name: 'Rimuovi dai preferiti: Poltrona Arco' })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Le idee iniziano qui.' }),
  ).toBeVisible();
  await page.goto('/product/modulo-sofa/');
  await page
    .getByRole('button', { name: 'Salva nei preferiti', exact: true })
    .click();
  await page.goto('/wishlist/');
  await page
    .getByRole('button', { name: 'Sposta nella selezione', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toContainText('Divano Modulo');
  await closeDialog(page);
  await expect(page.locator('.product-card')).toHaveCount(0);
  await page.evaluate(() => localStorage.setItem('unrelated-key', 'keep'));
  await page
    .getByRole('button', { name: 'Cancella preferenze', exact: true })
    .click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Conferma', exact: true })
    .click();
  await expect(
    page.getByRole('button', { name: 'La tua selezione (0)' }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() =>
        Object.keys(localStorage).filter((k) => k.startsWith('casa-velora:')),
      ),
    )
    .toEqual([]);
  expect(await page.evaluate(() => localStorage.getItem('unrelated-key'))).toBe(
    'keep',
  );
});
test('search focus trap, Escape restoration, accent matching and recent-search clearing', async ({
  page,
}) => {
  await page.goto('/');
  const trigger = page
    .getByRole('button', { name: 'Cerca', exact: true })
    .first();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('textbox')).toBeFocused();
  await dialog.getByRole('textbox').fill('boucle');
  await expect(
    dialog.getByRole('link', { name: /Poltrona Arco/ }),
  ).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(
        () => !!document.activeElement?.closest('dialog[open]'),
      ),
    ).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole('dialog').getByRole('textbox').fill('Alba');
  await page.getByRole('dialog').getByRole('textbox').press('Enter');
  await expect(page).toHaveURL(/q=Alba/);
  await expect
    .poll(() =>
      page.evaluate(() => localStorage.getItem('casa-velora:v1:recent')),
    )
    .toContain('Alba');
  await trigger.click();
  await page.getByRole('dialog').getByRole('textbox').fill('');
  await page.getByRole('button', { name: 'Cancella ricerche' }).click();
  expect(
    await page.evaluate(() => localStorage.getItem('casa-velora:v1:recent')),
  ).toBeNull();
});
test('mobile navigation, combined filters and quick view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page
    .getByRole('dialog')
    .locator('summary')
    .filter({ hasText: 'Arredamento' })
    .click();
  await page
    .getByRole('dialog')
    .getByRole('link', { name: 'Divani e poltrone' })
    .click();
  await expect(page).toHaveURL(/subcategory=seating/);
  await page.getByRole('button', { name: /^Filtri/ }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Prezzo massimo (€)').fill('1000');
  await dialog.getByLabel('Solo disponibili').check();
  await dialog.getByRole('button', { name: /Mostra risultati/ }).click();
  await expect(page.locator('.product-card')).toHaveCount(3);
  await page
    .locator('.product-card')
    .first()
    .getByRole('button', { name: /Anteprima/ })
    .click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test('contact and newsletter validate locally, transmit nothing, and retain no personal data', async ({
  page,
}) => {
  const sent: string[] = [];
  page.on('request', (r) => {
    if (!['GET', 'HEAD'].includes(r.method()) || r.postData())
      sent.push(r.url());
  });
  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Anteprima richiesta' }).click();
  await expect(page.locator('main').getByRole('alert')).toBeVisible();
  await page.getByLabel('Nome', { exact: true }).fill('Example visitor');
  await page.getByLabel('Email', { exact: true }).fill('test@example.com');
  await page
    .getByLabel('Messaggio', { exact: true })
    .fill('A fictional enquiry for the demonstration.');
  await page.getByRole('button', { name: 'Anteprima richiesta' }).click();
  await expect(
    page.getByRole('status').filter({ hasText: 'È solo un’anteprima. Non è stato inviato nulla.' }),
  ).toBeVisible();
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    'test@example.com',
  );
  await page.goto('/');
  await page.getByRole('button', { name: 'Iscriviti', exact: true }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText(
    'Inserisci un indirizzo email valido.',
  );
  await page
    .getByLabel('Email', { exact: true })
    .fill('newsletter@example.com');
  await page.getByRole('button', { name: 'Iscriviti', exact: true }).click();
  await expect(
    page.getByRole('status').filter({ hasText: 'È solo un’anteprima. Non è stato inviato nulla.' }),
  ).toBeVisible();
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    'newsletter@example.com',
  );
  expect(sent).toEqual([]);
});
test('corrupt and unavailable localStorage do not break the app', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem('casa-velora:v1:cart', '{invalid');
    localStorage.setItem('casa-velora:v1:wishlist', '["unknown",123]');
    localStorage.setItem('casa-velora:v1:language', '"zz"');
  });
  await page.goto('/cart/');
  await expect(
    page.getByRole('heading', { name: 'Uno spazio per le tue idee.' }),
  ).toBeVisible();
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Unavailable storage');
      },
    });
  });
  await page.goto('/product/modulo-sofa/');
  await page.locator('.gt-hide').first().click();
  await page
    .getByRole('button', { name: 'Aggiungi alla selezione', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toContainText('Divano Modulo');
});
test('keyboard-accessible mega menu, gallery and shop-the-look', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu Collezioni' }).click();
  await expect(
    page
      .getByRole('dialog')
      .getByRole('link', { name: 'Materia Naturale', exact: true }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('.hotspot').first().click();
  await expect(page.getByRole('dialog')).toContainText('Divano Modulo');
  await page
    .getByRole('dialog')
    .getByRole('link', { name: 'Scopri il prodotto' })
    .click();
  await page.getByRole('button', { name: 'Immagine 2', exact: true }).click();
  await expect(page.locator('.main-product-image img')).toHaveAttribute(
    'src',
    /alt.webp/,
  );
  await page
    .getByRole('button', { name: 'Ingrandisci immagine: Divano Modulo' })
    .click();
  await expect(page.locator('.zoom-image')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('button', { name: 'Ingrandisci immagine: Divano Modulo' }),
  ).toBeFocused();
});
test('WCAG automated audit for primary routes and dialogs', async ({
  page,
}) => {
  for (const path of [
    '/',
    '/shop/',
    '/product/modulo-sofa/',
    '/contact/',
    '/cart/',
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      result.violations,
      `${path}: ${JSON.stringify(result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))}`,
    ).toEqual([]);
  }
  await page
    .getByRole('button', { name: 'Cerca', exact: true })
    .first()
    .click();
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(result.violations).toEqual([]);
});
