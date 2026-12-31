import { expect } from '@playwright/test';
import { test } from './browser.mjs';
import { courses } from './site.mjs';
import { scenarios as compLabs } from './comp-labs.mjs';
import { scenarios as mathLabs } from './math-labs.mjs';
import { scenarios as physicsLabs } from './physics-labs.mjs';

async function advance(lab, steps, name = 'Next') {
  const button = lab.getByRole('button', { name, exact: true });
  for (let i = 0; i < steps; i++) await button.click();
}

// Check the effect of each interaction, including cases where the demo must reset.
const scenarios = {
  ...compLabs,
  ...mathLabs,
  ...physicsLabs,
  async implication(lab) {
    const rule = lab.getByRole('combobox');
    await expect(lab.locator('.diff')).toHaveCount(2);
    await rule.selectOption({ label: 'Contrapositive' });
    await expect(lab.locator('.diff')).toHaveCount(0);
    await expect(lab.locator('output')).toContainText('All 4 rows agree');
    await rule.selectOption({ label: 'Inverse' });
    await expect(lab.locator('output')).toContainText('2 disagreements');
  },
  async pascal(lab) {
    const players = lab.getByRole('slider', { name: 'Players' });
    const size = lab.getByRole('slider', { name: 'Team size' });
    await expect(lab.locator('output')).toContainText('6 with Mei + 4 without = 10');
    await players.fill('2');
    await expect(size).toHaveValue('2');
    await expect(lab.locator('.chosen text')).toHaveText('1');
    await size.press('Home');
    await expect(lab.locator('output')).toContainText('0 with Mei + 1 without = 1');
  },
  async overlap(lab) {
    const both = lab.getByRole('slider');
    await both.press('Home');
    await expect(lab.locator('output')).toContainText('Neither 0');
    await both.press('End');
    await expect(lab.locator('output')).toContainText('Neither 8');
    await expect(lab.locator('[data-mark="AG"]')).toHaveCount(9);
    await expect(lab.locator('[data-mark]')).toHaveCount(20);
  },
  async breadth(lab) {
    const result = lab.locator('output');
    await advance(lab, 3);
    await expect(result).toContainText('Queue: D E');
    await advance(lab, 1);
    await expect(result).toContainText('A → B → D → F (3 stops)');
    await advance(lab, 1, 'Back');
    await expect(lab.locator('.route')).toHaveCount(0);
    await lab.getByRole('combobox').selectOption({ label: 'Z to A' });
    await advance(lab, 6);
    await expect(result).toContainText('A → C → E → F (3 stops)');
    await expect(lab.getByRole('button', { name: 'Next' })).toBeDisabled();
  },
  async cycle(lab) {
    const time = lab.getByRole('slider', { name: 'Time' });
    await time.fill('0');
    await expect(lab.locator('output')).toHaveText('(0 - 1) % 3 = 2 → plum');
    await time.fill('3');
    await expect(lab.locator('.hit b')).toHaveText('plum');
    await time.press('ArrowRight');
    await expect(lab.locator('.hit b')).toHaveText('gold');
  },
  async rgb(lab) {
    await lab.getByRole('slider', { name: 'Red' }).fill('290');
    await lab.getByRole('slider', { name: 'Green' }).fill('165');
    await lab.getByRole('slider', { name: 'Blue' }).fill('-10');
    await expect(lab.locator('output')).toHaveText('Heights (290, 165, -10) → RGB (255, 165, 0) · #FFA500');
    await expect(lab.locator('.cells div')).toHaveCSS('background-color', 'rgb(255, 165, 0)');
    await advance(lab, 1, 'Reset');
    await expect(lab.locator('output')).toContainText('#808080');
  },
  async record(lab) {
    const row = lab.getByRole('combobox', { name: 'Saved row' });
    const result = lab.locator('output');
    await advance(lab, 2);
    await expect(result).toHaveText('["-12.5","8"]');
    await advance(lab, 2);
    await expect(result).toHaveText('(-12.5, 8.0)');
    await expect(lab.getByRole('button', { name: 'Next' })).toBeDisabled();
    await row.selectOption({ label: 'Extra tab' });
    await advance(lab, 3);
    await expect(result).toContainText('Expected 2 fields, got 3');
    await row.selectOption({ label: 'Missing y' });
    await advance(lab, 4);
    await expect(result).toContainText('Empty y coordinate');
    await advance(lab, 1, 'Reset');
    await expect(result).toHaveText('"-12.5\\t\\n"');
  },
  async machine(lab) {
    const action = name => lab.getByRole('button', { name, exact: true });
    await expect(action('Pass')).toBeDisabled();
    for (const result of ['Fail', 'Pass']) {
      await action('Attend').click();
      await action('Sit').click();
      await expect(lab.locator('.hit text')).toHaveText('Exam');
      await action(result).click();
      await expect(lab.locator('.hit text')).toHaveText(result === 'Fail' ? 'Enrolled' : 'Finished');
    }
    await expect(lab.getByRole('button', { disabled: false })).toHaveText('Reset');
    await action('Reset').click();
    await expect(action('Attend')).toBeEnabled();
  },
  async chess(lab) {
    const index = lab.getByRole('slider', { name: 'Index i' });
    const result = lab.locator('output');
    await expect(result).toContainText('row 0, column 7 · Tile(150, -200, 50, "black")');
    await index.press('ArrowRight');
    await expect(result).toContainText('row 1, column 0 · Tile(-200, -150, 50, "black")');
    await index.fill('63');
    await expect(result).toContainText('row 7, column 7 · Tile(150, 150, 50, "white")');
    await expect(lab.locator('rect[fill="white"]')).toHaveCount(32);
    await expect(lab.locator('rect[fill="black"]')).toHaveCount(32);
  },
  async saddle(lab) {
    const height = lab.getByRole('slider', { name: 'Height h' });
    const result = lab.locator('output');
    await height.fill('0');
    await expect(result).toContainText('Two lines · y = ±x');
    await height.fill('-0.4');
    await expect(result).toContainText('Hyperbola opening along y · Vertex distance = 0.6325');
    await advance(lab, 1, 'Reset');
    await expect(result).toContainText('h = 0.4 · Hyperbola opening along x');
  },
  async direction(lab) {
    const turn = lab.getByRole('slider', { name: 'Turn' });
    const result = lab.locator('output');
    await turn.fill('0');
    await expect(result).toContainText('Slope = 4.4721 (uphill)');
    await turn.fill('90');
    await expect(result).toContainText('Slope = 0 (level tangent)');
    await turn.fill('180');
    await expect(result).toContainText('Slope = -4.4721 (downhill)');
  },
  async slices(lab) {
    const orientation = lab.getByRole('combobox', { name: 'Slice orientation' });
    const result = lab.locator('output');
    await expect(result).toHaveText('x = 0.25 · 0.0625 ≤ y ≤ 0.25 · Slice length = 0.1875');
    await orientation.selectOption({ label: 'Horizontal' });
    await expect(lab.locator('svg')).toContainText('dx dy');
    await expect(result).toHaveText('y = 0.25 · 0.25 ≤ x ≤ 0.5 · Slice length = 0.25');
    await lab.getByRole('slider', { name: 'Position' }).fill('1');
    await expect(result).toContainText('Slice length = 0');
  },
  async winding(lab) {
    const center = lab.getByRole('slider', { name: 'Center c' });
    const result = lab.locator('output');
    await expect(result).toContainText('Winding number = 1 · Circulation = 2π');
    await lab.getByRole('combobox', { name: 'Traversal' }).selectOption({ label: 'Clockwise' });
    await expect(result).toContainText('Winding number = -1 · Circulation = −2π');
    await center.fill('1');
    await expect(result).toContainText('Path hits the origin · Winding and circulation undefined');
    await center.fill('1.5');
    await expect(result).toContainText('Winding number = 0 · Circulation = 0');
    await advance(lab, 1, 'Reset');
    await expect(result).toHaveText('c = 0.5 · Winding number = 1 · Circulation = 2π');
  },
  async quadrature(lab) {
    const rule = lab.getByRole('combobox', { name: 'Integration rule' });
    const strips = lab.getByRole('slider', { name: 'Strips' });
    await strips.fill('2');
    await expect(lab.locator('output')).toContainText('Area ≈ 0.312500');
    await expect(lab.locator('svg circle')).toHaveCount(2);
    await rule.selectOption({ label: 'Trapezoid' });
    await expect(lab.locator('output')).toContainText('Area ≈ 0.375000');
    await expect(lab.locator('svg circle')).toHaveCount(3);
    await rule.selectOption({ label: 'Simpson' });
    await expect(lab.locator('output')).toHaveText('n = 2 · Area ≈ 0.333333 · Absolute error = 0');
    await strips.press('ArrowRight');
    await expect(strips).toHaveValue('4');
    await advance(lab, 1, 'Reset');
    await expect(rule).toHaveValue('0');
  },
  async limacon(lab) {
    const shape = lab.getByRole('slider', { name: 'Shape a' });
    await shape.fill('1');
    await expect(lab.locator('output')).toContainText('cardioid · θ = 180° · r = 0');
    await shape.fill('2');
    await expect(lab.locator('output')).toContainText('inner loop · θ = 180° · r = -1 · (x, y) = (1, 0)');
    await lab.getByRole('slider', { name: 'Angle θ' }).fill('90');
    await expect(lab.locator('output')).toContainText('(x, y) = (0, 1)');
  },
  async sine(lab) {
    await lab.getByRole('slider', { name: 'Input x' }).fill('1');
    const degree = lab.getByRole('slider', { name: 'Degree' });
    await degree.fill('1');
    await expect(lab.locator('output')).toContainText('P(x) ≈ 1 · Absolute error = 1.59e-1');
    await degree.fill('5');
    await expect(lab.locator('output')).toContainText('P(x) ≈ 0.841667 · Absolute error = 1.96e-4');
  },
  async harmonics(lab) {
    const terms = lab.getByRole('slider');
    await terms.fill('1');
    await expect(lab.locator('output')).toContainText('At 0 → 0.5 · At π/2 ≈ 1.13662');
    await terms.fill('2');
    await expect(lab.locator('output')).toContainText('Highest frequency = 3 · At 0 → 0.5 · At π/2 ≈ 0.924413');
    await advance(lab, 1, 'Reset');
    await expect(terms).toHaveValue('3');
  },
  async tolerance(lab) {
    const slider = lab.getByRole('slider');
    await slider.fill('1');
    await expect(lab.locator('output')).toContainText('δ = 0.2');
    await expect(lab.locator('output')).toContainText('3.24 < x² < 4.84');
    await lab.getByText('Reset').click();
    await expect(slider).toHaveValue('2');
  },
  async secant(lab) {
    await lab.getByRole('slider').fill('-0.5');
    await expect(lab.locator('output')).toContainText('Secant slope = 1.5');
    await lab.getByRole('slider').fill('0');
    await expect(lab.locator('output')).toContainText('undefined. Its limit is 2');
  },
  async newton(lab) {
    await advance(lab, 1);
    await expect(lab.locator('output')).toContainText('Next x = 1.416666667');
    await advance(lab, 3);
    await expect(lab.locator('output')).toContainText('x = 1.414213562');
    await expect(lab.getByText('Next', { exact: true })).toBeDisabled();
    await advance(lab, 1, 'Reset');
    await expect(lab.locator('output')).toContainText('Step 0');
  },
  async cubic(lab) {
    await expect(lab.locator('output')).toContainText('local maximum');
    await lab.getByRole('slider').fill('0');
    await expect(lab.locator('output')).toContainText('f′ = -3 (falling) · f″ = 0 (inflection)');
    await lab.getByRole('slider').fill('1');
    await expect(lab.locator('output')).toContainText('local minimum');
  },
  async byte(lab) {
    await lab.getByRole('button', { name: 'Bit with weight 32' }).click();
    await expect(lab.locator('output')).toContainText('Decimal 97 · Hex 0x61 · ASCII a');
  },
  async binary(lab) {
    await lab.getByRole('combobox').selectOption('20');
    await advance(lab, 3, 'Compare');
    await expect(lab.locator('output')).toContainText('Return −1');
    await expect(lab.getByText('Compare')).toBeDisabled();
  },
  async pointers(lab) {
    await advance(lab, 3);
    await expect(lab.locator('.cells b span')).toHaveText(['9', '12']);
    await advance(lab, 1, 'Back');
    await expect(lab.locator('.cells b span')).toHaveText(['9', '9']);
  },
  async queue(lab) {
    await advance(lab, 1, 'Enqueue');
    await advance(lab, 1, 'Dequeue');
    await expect(lab.locator('output')).toContainText('Queue [13, 21, 34] · count = 3');
  },
  async studio(lab) {
    await advance(lab, 6);
    await expect(lab.locator('output')).toContainText('~Camera');
    await expect(lab.locator('.cells small')).toHaveText(['ended', 'ended', 'ended']);
  },
  async binding(lab) {
    await expect(lab.locator('.cells b')).toHaveText(['Member::category', 'Student::role']);
    await lab.getByRole('combobox').selectOption('copy');
    await expect(lab.locator('.cells b')).toHaveText(['Member::category', 'Member::role']);
  },
  async bst(lab) {
    await lab.getByRole('combobox').selectOption('erase');
    await advance(lab, 3);
    await expect(lab.locator('g.hit text')).toHaveText('50');
    await expect(lab.locator('svg text')).toHaveCount(8);
    await expect(lab.locator('output')).toContainText('Relink 55');
    await advance(lab, 1, 'Reset');
    await expect(lab.locator('g.hit text')).toHaveText('40');
    await expect(lab.locator('svg text')).toHaveCount(9);
  },
  async probing(lab) {
    await advance(lab, 4);
    await expect(lab.locator('.cells b').nth(0)).toHaveText('49');
    await lab.getByRole('combobox').selectOption('double');
    await advance(lab, 4);
    await expect(lab.locator('.cells b').nth(6)).toHaveText('49');
    await advance(lab, 1, 'Reset');
    await expect(lab.getByRole('combobox')).toHaveValue('double');
    await expect(lab.locator('output')).toContainText('0/8 · All slots are empty');
  },
  async rebuild(lab) {
    await lab.getByRole('combobox').selectOption('bulb.h');
    await expect(lab.locator('.hit b')).toHaveText(['bulb.o', 'lamp.o', 'main.o', 'showroom']);
    await lab.getByRole('combobox').selectOption('Nothing');
    await expect(lab.locator('.hit')).toHaveCount(0);
  },
};

// Each lab has its own controls. Reuse the large document across its scenarios.
for (const { title, path, demos } of courses) {
  if (!Object.keys(demos).length) continue;
  test(title + ' interactive examples', async ({ page }) => {
    await page.goto('/' + path);
    await expect(page.locator('.lab')).toHaveCount(Object.keys(demos).length);
    for (const [heading, key] of Object.entries(demos)) {
      await test.step(heading, async () => {
        const topic = page.locator(`[data-demo="${key}"]`);
        await expect(topic.locator('h3')).toHaveText(heading);
        const lab = topic.getByRole('group');
        await expect(lab).toBeVisible();
        await expect(lab).toHaveAccessibleName(/.+/);
        const output = lab.locator('output[aria-live="polite"]');
        const initial = await output.textContent();
        expect(initial).toBeTruthy();
        expect(scenarios[key], 'Add a scenario for ' + key).toBeDefined();
        await scenarios[key](lab);
        const reset = lab.getByRole('button', { name: 'Reset', exact: true });
        // These traces restart the current choice, verified within their scenarios.
        if (!['record', 'bst', 'probing'].includes(key) && await reset.count()) {
          await reset.click();
          await expect(output).toHaveText(initial);
        }
      });
    }
  });
}
