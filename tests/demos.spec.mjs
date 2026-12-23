import { expect } from '@playwright/test';
import { test } from './browser.mjs';
import { courses } from './site.mjs';

async function advance(lab, steps, name = 'Next') {
  const button = lab.getByRole('button', { name, exact: true });
  for (let i = 0; i < steps; i++) await button.click();
}

// Check the effect of each interaction, including cases where the demo must reset.
const scenarios = {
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
  },
  async probing(lab) {
    await advance(lab, 4);
    await expect(lab.locator('.cells b').nth(0)).toHaveText('49');
    await lab.getByRole('combobox').selectOption('double');
    await advance(lab, 4);
    await expect(lab.locator('.cells b').nth(6)).toHaveText('49');
  },
  async rebuild(lab) {
    await lab.getByRole('combobox').selectOption('bulb.h');
    await expect(lab.locator('.hit b')).toHaveText(['bulb.o', 'lamp.o', 'main.o', 'showroom']);
    await lab.getByRole('combobox').selectOption('Nothing');
    await expect(lab.locator('.hit')).toHaveCount(0);
  },
};

for (const { title, path, demos } of courses) {
  for (const [heading, key] of Object.entries(demos)) {
    test(`${title} demo – ${heading}`, async ({ page }) => {
      await page.goto('/' + path);
      const topic = page.locator(`[data-demo="${key}"]`);
      await expect(topic.locator('h3')).toHaveText(heading);
      const lab = topic.getByRole('group');
      await expect(lab).toBeVisible();
      expect(scenarios[key], 'Add a scenario for ' + key).toBeDefined();
      await scenarios[key](lab);
    });
  }
}
