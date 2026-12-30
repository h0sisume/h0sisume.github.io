import { expect } from '@playwright/test';

const slider = (lab, name) => lab.getByRole('slider', { name, exact: true });

export const scenarios = {
  async sequenceTail(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('All n ≥ 13 have error below 0.25');
    const epsilon = slider(lab, 'Tolerance ε');
    await epsilon.press('Home');
    await expect(result).toContainText('All n ≥ 31 have error below 0.1');
    await epsilon.fill('0.35');
    await expect(result).toContainText('All n ≥ 9 have error below 0.35');
  },

  async darbouxGap(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Lower = 0.2188 · Upper = 0.4688 · Gap = 0.25');
    await slider(lab, 'Cells').fill('8');
    await expect(result).toContainText('Gap = 0.125');
    await expect(lab.locator('svg rect[fill^="url"]')).toHaveCount(8);
    await slider(lab, 'Cells').press('Home');
    await expect(result).toContainText('Lower = 0 · Upper = 1 · Gap = 1');
  },

  async uniformPowers(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('At x ≈ 0.8409, error = 0.5');
    await slider(lab, 'Power n').fill('16');
    await expect(result).toContainText('At x ≈ 0.9576, error = 0.5 · Supremum error = 1 (unattained)');
    await slider(lab, 'Endpoint r').fill('0.8');
    await expect(result).toContainText('Maximum error = 0.0281 at x = 0.8');
  },

  async limitPaths(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('On the line: 0.4 → 0 · On the parabola: 0.5');
    await slider(lab, 'Input x').press('Home');
    await expect(result).toContainText('On the line: 0.01 → 0 · On the parabola: 0.5');
    await slider(lab, 'Bend c').fill('-1');
    await expect(result).toContainText('On the parabola: -0.5');
    await slider(lab, 'Bend c').fill('0');
    await expect(result).toContainText('On the parabola: 0 for every x');
  },

  async tangentTest(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Tangent second derivative = -1 · Strict local maximum');
    await slider(lab, 'Coefficient c').fill('0.5');
    await expect(result).toContainText('Quadratic test inconclusive');
    await expect(result).toContainText('fourth-order term gives a strict maximum');
    await slider(lab, 'Coefficient c').fill('1');
    await expect(result).toContainText('Tangent second derivative = 1 · Strict local minimum');
  },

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
