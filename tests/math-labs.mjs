import { expect } from '@playwright/test';

const slider = (lab, name) => lab.getByRole('slider', { name, exact: true });

export const scenarios = {
  async rankCases(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Unique solution · (2, 1)');
    await slider(lab, 'Coefficient a').press('ArrowLeft');
    await expect(result).toContainText('No solution');
    await expect(lab.locator('svg circle')).toHaveCount(0);
    await slider(lab, 'Target b').fill('6');
    await expect(result).toContainText('Infinitely many solutions');
    await lab.getByRole('button', { name: 'Reset' }).click();
    await expect(lab.locator('svg circle')).toHaveCount(1);
  },

  async lineFit(lab) {
    const result = lab.locator('output');
    await slider(lab, 'Slope m').fill('1');
    await expect(result).toContainText('Σr = 0 · Σtr = 0 · Squared error = 6 (minimum)');
    await slider(lab, 'Intercept c').fill('3');
    await expect(result).toContainText('Squared error = 9');
    await expect(result).not.toContainText('minimum');
  },

  async signedArea(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('det = 2 · Area = 2 · Counterclockwise');
    await slider(lab, 'Vertical h').fill('1');
    await expect(result).toContainText('Area = 0 · Collapsed');
    await slider(lab, 'Vertical h').fill('0');
    await expect(result).toContainText('det = -2 · Area = 2 · Clockwise');
  },

  async eigenDirection(lab) {
    const angle = slider(lab, 'Angle θ');
    const result = lab.locator('output');
    await angle.fill('45');
    await expect(result).toContainText('det = 0 · Eigenvector · λ = 3');
    await angle.press('ArrowRight');
    await expect(result).toContainText('Different lines');
    await angle.fill('135');
    await expect(result).toContainText('Eigenvector · λ = -1');
  },

  async tileFlags(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('400/875 ≈ 45.71%');
    await slider(lab, 'False alarm %').fill('0');
    await expect(result).toContainText('400/400 ≈ 100.00%');
    await slider(lab, 'Scratched %').fill('0');
    await expect(result).toContainText('Undefined · no flags');
    await lab.getByRole('button', { name: 'Reset' }).click();
    await expect(result).toContainText('400/875 ≈ 45.71%');
  },

  async waitingTime(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('P(T > s) ≈ 22.31%');
    await expect(result).toContainText('Conditional chance ≈ 36.79%');
    await slider(lab, 'Elapsed s').fill('0');
    await expect(result).toContainText('P(T > s) ≈ 100.00%');
    await expect(result).toContainText('Conditional chance ≈ 36.79%');
    await slider(lab, 'Extra t').fill('0');
    await expect(result).toContainText('Conditional chance ≈ 100.00%');
  },

  async diceSum(lab) {
    const total = slider(lab, 'Total');
    const result = lab.locator('output');
    await expect(result).toContainText('4/36 ≈ 11.11%');
    await total.fill('7');
    await expect(result).toContainText('6/36 ≈ 16.67%');
    await total.press('End');
    await expect(result).toContainText('P(X + Y = 12) = 1/36');
  },

  async coinAverage(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Exact tail ≈ 28.91% · Chebyshev bound = 50.00%');
    await slider(lab, 'Tosses n').fill('4');
    await expect(result).toContainText('Exact tail ≈ 62.50% · Chebyshev bound = 100.00%');
    await slider(lab, 'Tosses n').fill('40');
    await expect(result).toContainText('Chebyshev bound = 10.00%');
  },
};
