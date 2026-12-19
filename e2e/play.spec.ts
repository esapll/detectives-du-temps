import { expect, test, type Page } from '@playwright/test';

/**
 * Joue chaque niveau en entier, comme un enfant :
 * reconstitue le puzzle (échanges + retournements), puis touche les 3 intrus.
 */
async function solvePuzzle(page: Page) {
  for (let guard = 0; guard < 80; guard++) {
    const tiles = await page.$$eval('.tile', (ts) => {
      const n = Math.round(Math.sqrt(ts.length));
      return ts.map((t) => {
        const p = t.querySelector('.pic') as HTMLElement;
        const [x, y] = p.style.backgroundPosition.split(' ').map(parseFloat);
        return { piece: Math.round((y / 100) * (n - 1)) * n + Math.round((x / 100) * (n - 1)), flipped: p.classList.contains('f') };
      });
    });
    const tap = async (s: number) => {
      const bb = (await page.locator(`.tile[data-s="${s}"]`).boundingBox())!;
      await page.mouse.click(bb.x + bb.width * 0.2, bb.y + bb.height * 0.2);
    };
    const wrong = tiles.findIndex((t, s) => t.piece !== s);
    if (wrong >= 0) {
      const from = tiles.findIndex((t) => t.piece === wrong);
      await tap(wrong); await tap(from);
      continue;
    }
    const flipped = tiles.findIndex((t) => t.flipped);
    if (flipped < 0) return;
    await tap(flipped);
    await page.locator(`.tile[data-s="${flipped}"] .rot`).click();
  }
  throw new Error('puzzle non résolu');
}

test('chaque niveau de chaque époque se termine', async ({ page }) => {
  test.setTimeout(600_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/');
  const themes = await page.locator('.th').count();
  for (let i = 0; i < themes; i++) {
    // Chaque niveau deux fois : d'abord la deuxième scène (V), puis la première (L).
    for (let l = 0; l < 4; l++) {
      await page.locator(`button[data-i="${i}"][data-l="${l % 2}"][data-v="${l < 2 ? 1 : 0}"]`).click();
      await solvePuzzle(page);
      await expect(page.locator('#scene')).toBeVisible({ timeout: 5000 });
      for (let k = 0; k < 3; k++) {
        const bb = (await page.locator(`#scene [data-a="${k}"]`).boundingBox())!;
        await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
      }
      await expect(page.locator('.slot.got')).toHaveCount(3);
      await expect(page.locator('#ov')).toBeVisible({ timeout: 6000 });
      await page.locator('#whome').click();
    }
  }
  expect(errors).toEqual([]);
});

test('aucun intrus n’est caché sous la zone de clic d’un autre objet', async ({ page }) => {
  await page.goto('/');
  const blocked = await page.evaluate(() => {
    const NS = 'http://www.w3.org/2000/svg';
    const out: string[] = [];
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:0;top:0;width:600px;height:450px;z-index:99';
    document.body.appendChild(host);
    (window as any).__detectives.THEMES.forEach((t: any) => [...t.L, ...t.V].forEach((lv: any, j: number) => {
      const l = j % 2;
      host.innerHTML = lv.full;
      const svg = host.querySelector('svg')!;
      svg.style.cssText = 'width:600px;height:450px';
      // Mêmes zones de clic que dans le jeu (voir src/game/investigate.ts)
      svg.querySelectorAll<SVGGElement>('[data-a],[data-d]').forEach((g) => {
        const b = g.getBBox(), p = g.hasAttribute('data-a') ? (l ? 7 : 9) : 3;
        const r = document.createElementNS(NS, 'rect');
        Object.entries({ x: b.x - p, y: b.y - p, width: b.width + 2 * p, height: b.height + 2 * p, fill: 'transparent' })
          .forEach(([k, v]) => r.setAttribute(k, String(v)));
        g.insertBefore(r, g.firstChild);
      });
      svg.querySelectorAll<SVGGElement>('[data-a]').forEach((g) => {
        const r = g.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('[data-a],[data-d]');
        if (hit !== g) out.push(`${t.id} niveau ${l + 1} scène ${j < 2 ? 1 : 2}, intrus ${g.dataset.a}`);
      });
    }));
    host.remove();
    return out;
  });
  expect(blocked).toEqual([]);
});
