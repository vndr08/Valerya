import { expect, test, type Page } from '@playwright/test';
import path from 'node:path';

const ROUTES = [
  '/',
  '/studio/',
  '/products/',
  '/products/vanguard/',
  '/products/nira/',
  '/contact/',
] as const;

const VIEWPORT_WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920] as const;

function attachStrictDiagnostics(page: Page) {
  const consoleIssues: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    const type = msg.type();
    const text = msg.text();
    // Catch errors and React/Motion/hydration warnings; ignore benign headless WebGL software rasterizer info
    if (type === 'error') {
      if (text.includes('WebGL') && text.includes('context')) return;
      consoleIssues.push(`[console.error] ${text}`);
    } else if (
      type === 'warning' &&
      (text.toLowerCase().includes('hydration') ||
        text.includes('did not match') ||
        text.includes('Expected length') ||
        text.includes('attribute r:'))
    ) {
      consoleIssues.push(`[console.warn] ${text}`);
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  page.on('requestfailed', (req) => {
    const url = req.url();
    if (url.startsWith('http://127.0.0.1:4173')) {
      const errText = req.failure()?.errorText || 'unknown';
      // Aborted prefetch during fast navigation is normal in browsers
      if (!errText.includes('ERR_ABORTED') && !errText.includes('cancelled')) {
        failedRequests.push(`${req.method()} ${url} -> ${errText}`);
      }
    }
  });

  page.on('response', (res) => {
    const url = res.url();
    if (url.startsWith('http://127.0.0.1:4173') && res.status() >= 400) {
      if (!url.endsWith('/404-check/')) {
        failedRequests.push(`HTTP ${res.status()} ${url}`);
      }
    }
  });

  return {
    assertClean: () => {
      expect(pageErrors, 'Uncaught page errors').toEqual([]);
      expect(consoleIssues, 'Console errors or hydration/SVG warnings').toEqual([]);
      expect(failedRequests, 'Failed local network requests').toEqual([]);
    },
  };
}

test.describe('Valerya Production Static Build QA', () => {
  test('All routes render cleanly with zero console/hydration/network errors and strict VANGUARD link scoping', async ({
    page,
  }) => {
    const diag = attachStrictDiagnostics(page);

    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('h1')).toBeVisible();

      // Primary nav must never contain external VANGUARD launch link
      const navLinks = await page
        .locator('.primary-nav a')
        .evaluateAll((els) => els.map((e) => e.getAttribute('href')));
      expect(navLinks).toEqual(['/', '/studio/', '/products/', '/contact/']);

      const dashboardLinks = await page
        .locator('a[href*="vanguard.valerya.my.id"]')
        .count();

      if (route === '/products/vanguard/') {
        expect(dashboardLinks).toBeGreaterThanOrEqual(1);
      } else {
        expect(dashboardLinks).toBe(0);
      }
    }

    // Check Company Profile PDF & SEO static endpoints
    const pdfRes = await page.request.get('/company-profile.pdf');
    expect(pdfRes.status()).toBe(200);
    expect(pdfRes.headers()['content-type']).toContain('application/pdf');

    const robotsRes = await page.request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain('sitemap.xml');

    const sitemapRes = await page.request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain('/products/vanguard/');

    diag.assertClean();
  });

  test('Client route transitions, active nav state, capability accordion, and topology story work smoothly', async ({
    page,
  }) => {
    const diag = attachStrictDiagnostics(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Capability Explorer interaction
    const secondCapBtn = page.locator('#cap-trigger-ai-automation');
    await secondCapBtn.click();
    await expect(secondCapBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#cap-panel-ai-automation')).toBeVisible();

    // OperationsStory stage tabs
    const tanganiBtn = page.getByRole('button', { name: /02.*TANGANI/i });
    await tanganiBtn.click();
    await expect(tanganiBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText('Triase Kendala & Eskalasi Teknis Terstruktur')
    ).toBeVisible();

    // Route transitions via primary nav
    await page.locator('.primary-nav a[href="/studio/"]').click();
    await expect(page).toHaveURL(/\/studio\/$/);
    await expect(
      page.locator('.primary-nav a[href="/studio/"]')
    ).toHaveAttribute('aria-current', 'page');

    await page.locator('.primary-nav a[href="/products/"]').click();
    await expect(page).toHaveURL(/\/products\/$/);
    await expect(
      page.locator('.primary-nav a[href="/products/"]')
    ).toHaveAttribute('aria-current', 'page');

    await page.locator('.primary-nav a[href="/contact/"]').click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await expect(
      page.locator('.primary-nav a[href="/contact/"]')
    ).toHaveAttribute('aria-current', 'page');

    // Contact Brief Composer updates mailto and WhatsApp links dynamically
    await page.getByRole('button', { name: /Pilot Produk NIRA/i }).click();
    await page.fill('#brief-org-input', 'PT Armada Nusantara');
    await page.fill('#brief-context-input', 'Uji coba triase kendala 25 unit truk.');
    const mailHref = await page
      .locator('.composer-actions a[href^="mailto:"]')
      .getAttribute('href');
    expect(mailHref).toContain('valerya.tech@gmail.com');
    expect(mailHref).toContain('Armada%20Nusantara');

    const waHref = await page
      .locator('.composer-actions a[href^="https://wa.me/"]')
      .getAttribute('href');
    expect(waHref).toContain('6282175154739');

    diag.assertClean();
  });

  test('3D Sculpture controls, inspector pills, and WebGL-disabled CAD fallback work seamlessly', async ({
    page,
  }) => {
    const diag = attachStrictDiagnostics(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const uraiBtn = page.getByRole('button', { name: 'Urai', exact: true });
    const rangkaBtn = page.getByRole('button', { name: 'Rangka', exact: true });
    const jedaBtn = page.getByRole('button', { name: 'Jeda', exact: true });
    const resetBtn = page.getByRole('button', { name: 'Reset', exact: true });

    await expect(uraiBtn).toBeVisible();
    await uraiBtn.click();
    await expect(uraiBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('URAI KOMPONEN (5 UNIT)')).toBeVisible();

    await rangkaBtn.click();
    await expect(rangkaBtn).toHaveAttribute('aria-pressed', 'true');

    await jedaBtn.click();
    await expect(
      page.getByRole('button', { name: 'Putar', exact: true })
    ).toHaveAttribute('aria-pressed', 'true');

    // Select piece 04 (Kantilever Oksida)
    const piece04Btn = page.getByRole('button', { name: /04 · Kantilever/i });
    await piece04Btn.click();
    await expect(piece04Btn).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/KOMPONEN 04 — KANTILEVER OKSIDA/i)
    ).toBeVisible();

    await resetBtn.click();
    await expect(uraiBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(rangkaBtn).toHaveAttribute('aria-pressed', 'false');

    diag.assertClean();
  });

  test('WebGL unavailable environment gracefully renders interactive SVG CAD fallback', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
    });
    await context.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = function () {
        return null;
      };
    });
    const page = await context.newPage();
    const diag = attachStrictDiagnostics(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    const fallbackSvg = page.locator('.fallback-cad-svg');
    await expect(fallbackSvg).toBeVisible();

    await page.getByRole('button', { name: 'Urai', exact: true }).click();
    await expect(
      page.getByRole('button', { name: 'Urai', exact: true })
    ).toHaveAttribute('aria-pressed', 'true');

    diag.assertClean();
    await context.close();
  });

  test('VANGUARD and NIRA dedicated product consoles operate through all states', async ({
    page,
  }) => {
    const diag = attachStrictDiagnostics(page);
    await page.setViewportSize({ width: 1440, height: 900 });

    // VANGUARD full console
    await page.goto('/products/vanguard/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /VGD-03/i }).first().click();
    await expect(page.getByText(/FOKUS: VGD-03/i)).toBeVisible();

    const gfBtn = page.getByRole('button', { name: /Geofence:/i });
    await gfBtn.click();
    await expect(gfBtn).toContainText('Nonaktif');

    await page.getByRole('tab', { name: 'Dispatch & Tugas' }).click();
    const verifyBtn = page
      .getByRole('button', { name: 'Verifikasi Tugas' })
      .first();
    await verifyBtn.click();
    await expect(page.getByText('Terverifikasi ✓').first()).toBeVisible();

    await page.getByRole('tab', { name: 'Insiden & Bukti' }).click();
    await page.getByRole('button', { name: 'Tandai Ditinjau' }).first().click();
    await expect(page.getByText('Sudah Ditinjau ✓').first()).toBeVisible();

    await page.getByRole('tab', { name: 'Riwayat & Laporan' }).click();
    await expect(
      page.getByText(/Riwayat Perjalanan & Ringkasan Shift/i)
    ).toBeVisible();

    // NIRA full console
    await page.goto('/products/nira/', { waitUntil: 'networkidle' });
    await expect(page.getByText('NIRA-SIM-204')).toBeVisible();
    await expect(page.getByText('Draf Triase')).toBeVisible();

    await page
      .getByRole('button', { name: /Catat gejala|Kirim panduan/i })
      .click();
    await expect(page.getByText('Tiket Terbuka')).toBeVisible();

    await page.getByRole('tab', { name: /SKN-02/i }).click();
    await expect(page.getByText('NIRA-SIM-209')).toBeVisible();

    await page.getByRole('tab', { name: 'Analitik & Evaluasi' }).click();
    await expect(
      page.getByText(/Ringkasan Evaluasi & Analitik Operasional/i)
    ).toBeVisible();

    diag.assertClean();
  });

  test('Responsive widths (320..1920px), mobile menu, keyboard navigation, and reduced-motion', async ({
    page,
    browserName,
  }) => {
    const diag = attachStrictDiagnostics(page);

    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      for (const width of VIEWPORT_WIDTHS) {
        await page.setViewportSize({ width, height: 860 });
        const overflow = await page.evaluate(() => {
          return (
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth + 1
          );
        });
        expect(
          overflow,
          `Horizontal overflow detected on ${route} at ${width}px`
        ).toBe(false);
      }
    }

    // Mobile drawer interaction at 375px
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const menuBtn = page.locator('.mobile-menu-btn');
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.locator('#mobile-navigation-drawer')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-navigation-drawer')).toBeHidden();

    // Keyboard navigation & skip link at 1280px (macOS WebKit uses Alt+Tab for links)
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(page.locator('.skip-link')).toBeFocused();

    // Reduced-motion mode
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toBeVisible();

    diag.assertClean();
  });

  test('Capture full desktop and mobile screenshots across all pages', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'Screenshots captured once on Chromium');
    const outDir =
      '/Users/vdr/.gemini/antigravity/brain/a6c76b2c-4acf-415a-8ae3-8e67407c6273/scratch/screenshots';

    const pagesToCapture = [
      ['home', '/'],
      ['studio', '/studio/'],
      ['products', '/products/'],
      ['vanguard', '/products/vanguard/'],
      ['nira', '/products/nira/'],
      ['contact', '/contact/'],
    ] as const;

    for (const [slug, url] of pagesToCapture) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(450);
      await page.screenshot({
        path: path.join(outDir, `${slug}-desktop.png`),
        fullPage: true,
      });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(outDir, `${slug}-mobile.png`),
        fullPage: true,
      });
    }
  });
});
