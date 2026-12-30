import { expect } from '@playwright/test';

const slider = (lab, name) => lab.getByRole('slider', { name, exact: true });

export const scenarios = {
  async ellipseContact(lab) {
    const angle = slider(lab, 'Parameter t (°)');
    const out = lab.locator('output');
    await angle.press('Home');
    await expect(out).toContainText('Radius = 0.5 · κ = 2 · Centre = (1.5, 0)');
    await angle.fill('90');
    await expect(out).toContainText('Radius = 4 · κ = 0.25 · Centre = (0, -3)');
  },

  async stereoRay(lab) {
    const radius = slider(lab, 'Plane radius r');
    const out = lab.locator('output');
    await expect(out).toContainText('(0.8, 0.6) · Length scale = 0.4');
    await radius.press('Home');
    await expect(out).toContainText('(0, -1) · Length scale = 2');
    await radius.fill('1');
    await expect(out).toContainText('(1, 0) · Length scale = 1');
  },

  async saddleCut(lab) {
    const bend = slider(lab, 'Normal curvature');
    const out = lab.locator('output');
    await expect(out).toContainText('Normal curvature = 0.5 · θ = 45°');
    await bend.press('Home');
    await expect(out).toContainText('θ = 90° · Bends down');
    await bend.fill('0');
    await expect(out).toContainText('θ = 54.7356° · Straight · K = −2');
    await bend.press('End');
    await expect(out).toContainText('θ = 0° · Bends up');
  },

  async torusBend(lab) {
    const angle = slider(lab, 'Profile t (°)');
    const out = lab.locator('output');
    await expect(out).toContainText('K = 0 · Area factor = 3');
    await angle.press('Home');
    await expect(out).toContainText('K = 0.25 · Area factor = 4 · K × area factor = 1');
    await angle.fill('180');
    await expect(out).toContainText('K = -0.5 · Area factor = 2 · K × area factor = -1');
  },

  async latitudeTurn(lab) {
    const angle = slider(lab, 'Colatitude φ (°)');
    const out = lab.locator('output');
    await expect(out).toContainText('Geodesic curvature = 0.5774 · Boundary turn = 3.1416 rad');
    await angle.fill('90');
    await expect(out).toContainText('Geodesic curvature = 0 · Boundary turn = 0 rad');
    await angle.fill('120');
    await expect(out).toContainText('Geodesic curvature = -0.5774 · Boundary turn = -3.1416 rad');
  },

  async sphereExcess(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Angle sum = 270° · Excess = 1.5708 rad · Area = 1.5708');
    await slider(lab, 'Radius R').press('ArrowRight');
    await expect(out).toContainText('Excess = 1.5708 rad · Area = 6.2832 · K = 0.25');
    await slider(lab, 'Polar angle α (°)').press('Home');
    await expect(out).toContainText('Angle sum = 195° · Excess = 0.2618 rad · Area = 1.0472');
  },

  async rootBracket(lab) {
    const step = slider(lab, 'Step n');
    const out = lab.locator('output');
    await expect(out).toContainText('Midpoint = 1.375 · Error ≈ 0.0392136 · Bound = 0.125');
    await step.press('Home');
    await expect(out).toContainText('[1, 2] · Midpoint = 1.5');
    await step.press('End');
    await expect(out).toContainText('Bound = 0.0009765625');
    await expect(lab.locator('circle')).toHaveCount(10);
  },

  async rungeNodes(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('11 nodes · At x = 0.9 · True = 0.0471 · Global = 1.5787 · Linear = 0.0486');
    await slider(lab, 'Degree n').press('Home');
    await expect(out).toContainText('5 nodes');
    await expect(out).toContainText('Linear = 0.0584');
  },

  async stepError(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Forward error = 0.00501671 · Centred error = 0.000016666');
    await slider(lab, 'Exponent k').press('End');
    await expect(out).toContainText('Forward error = 1 · Centred error = 1');
  },

  async eulerMode(lab) {
    const h = slider(lab, 'Step h');
    const out = lab.locator('output');
    await expect(out).toContainText('Forward = -1.5 (grows) · Backward = 0.285714 · Trapezoidal = -0.111111');
    await h.fill('0.2');
    await expect(out).toContainText('Forward = -1 (no decay)');
    await h.press('Home');
    await expect(out).toContainText('Forward = 0.5 (decays)');
  },

  async weakAxis(lab) {
    const k = slider(lab, 'Exponent k');
    const out = lab.locator('output');
    await k.press('Home');
    await expect(out).toContainText('κ₂ = 1 · Residual = 1');
    await k.press('End');
    await expect(out).toContainText('κ₂ = 100000000 · Residual = 1e-8 · Forward error = 1 · Bound = 1');
  },

  async powerGap(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Ratio = 0.000976563');
    await slider(lab, 'Ratio s').press('Home');
    await slider(lab, 'Steps k').press('ArrowRight');
    await expect(out).toContainText('k = 11 · Ratio = -1 · Angle to first axis = 45°');
    await slider(lab, 'Ratio s').fill('0');
    await expect(out).toContainText('Ratio = 0 · Angle to first axis = 0°');
  },

  async cantorLevels(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Length = 4/9 ≈ 0.4444 · Slope on each piece = 2.25');
    const stage = slider(lab, 'Stage n');
    await stage.press('Home');
    await expect(result).toContainText('Pieces = 1 · Length = 1/1');
    await stage.press('End');
    await expect(lab.locator('svg rect')).toHaveCount(32);
    await expect(result).toContainText('Total rise = 1');
  },

  async simpleTent(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Lower area = 0.375 · Missing area = 0.125');
    const level = slider(lab, 'Level n');
    await level.press('ArrowRight');
    await expect(result).toContainText('Lower area = 0.4375 · Missing area = 0.0625');
    await level.press('Home');
    await expect(result).toContainText('Bands = 1 · Lower area = 0 · Missing area = 0.5');
  },

  async shrinkingSpike(lab) {
    const result = lab.locator('output');
    await slider(lab, 'Index n').press('End');
    await expect(result).toContainText('Width = 1/16 · Height ≈ 16 · Integral ≈ 1 · Area stays at one');
    await slider(lab, 'Exponent α').fill('0.5');
    await expect(result).toContainText('Height ≈ 4 · Integral ≈ 0.25 · Area tends to zero');
    await slider(lab, 'Exponent α').press('Home');
    await expect(result).toContainText('Height ≈ 1 · Integral ≈ 0.0625');
  },

  async sectionLengths(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Vertical = 0.1875 · Horizontal = 0.25');
    await slider(lab, 'Position t').fill('0.81');
    await expect(result).toContainText('Vertical = 0.1539 · Horizontal = 0.09');
    await slider(lab, 'Position t').press('End');
    await expect(result).toContainText('Vertical = 0 · Horizontal = 0 · Both integrate to 1/6');
  },

  async jumpAverage(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Average = 0.75 · Mean absolute error = 0.25');
    await slider(lab, 'Radius r').fill('0.25');
    await expect(result).toContainText('Average = 1 · Mean absolute error = 0');
    await slider(lab, 'Centre a').fill('0');
    await slider(lab, 'Radius r').press('Home');
    await expect(result).toContainText('f(a) = 1 · Average = 0.5 · Mean absolute error = 0.5');
    await slider(lab, 'Centre a').press('ArrowLeft');
    await expect(result).toContainText('f(a) = 0 · Average = 0 · Mean absolute error = 0');
  },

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
