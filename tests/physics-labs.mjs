import { expect } from '@playwright/test';

const slider = (lab, name) => lab.getByRole('slider', { name, exact: true });
const choice = (lab, name) => lab.getByRole('combobox', { name, exact: true });

export const scenarios = {
  async phyFlight(lab) {
    const out = lab.locator('output'), angle = slider(lab, 'Angle (degrees)');
    await expect(out).toContainText('30° · Range 35.35 m · Peak 5.10 m');
    await angle.fill('60');
    await expect(out).toContainText('60° · Range 35.35 m · Peak 15.31 m');
    await angle.fill('45');
    await expect(out).toContainText('Range 40.82 m');
    await angle.press('End');
    await expect(out).toContainText('Range 0.00 m · Peak 20.41 m');
  },

  async phyImpact(lab) {
    const out = lab.locator('output'), kind = choice(lab, 'Collision');
    await expect(out).toContainText('Velocities -2, 4 m/s · Momentum 6 kg·m/s · Kinetic energy 18 J');
    await kind.selectOption('Partial');
    await expect(out).toContainText('Kinetic energy 9 J · Lost 9 J');
    await kind.selectOption('Sticking');
    await expect(out).toContainText('Velocities 2, 2 m/s · Momentum 6 kg·m/s · Kinetic energy 6 J · Lost 12 J');
  },

  async phyRoll(lab) {
    const out = lab.locator('output'), body = choice(lab, 'Shape');
    await expect(out).toContainText('Speed 3.61 m/s');
    await body.selectOption('Thin hoop');
    await expect(out).toContainText('Translation 4.90 J/kg · Rotation 4.90 J/kg');
    await body.selectOption('Solid sphere');
    await expect(out).toContainText('Speed 3.74 m/s');
    await slider(lab, 'Drop (cm)').press('Home');
    await expect(out).toContainText('Speed 0.00 m/s');
  },

  async phyModes(lab) {
    const out = lab.locator('output'), mode = slider(lab, 'Mode number');
    await expect(out).toContainText('4 nodes · Wavelength 0.800 m · Frequency 150 Hz');
    await mode.press('Home');
    await expect(out).toContainText('2 nodes · Wavelength 2.400 m · Frequency 50 Hz');
    await mode.press('End');
    await expect(out).toContainText('9 nodes · Wavelength 0.300 m · Frequency 400 Hz');
    await expect(lab.locator('svg circle')).toHaveCount(9);
  },

  async phyGas(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('300.0 K · Pressure 124.7 kPa · Work by gas 1728.8 J');
    await choice(lab, 'Process').selectOption('Adiabatic');
    await expect(out).toContainText('189.0 K · Pressure 78.6 kPa · Work by gas 1384.4 J');
    await slider(lab, 'Final volume (L)').press('Home');
    await expect(out).toContainText('300.0 K · Pressure 249.4 kPa · Work by gas 0.0 J');
  },

  async phyEngine(lab) {
    const out = lab.locator('output'), cold = slider(lab, 'Cold side (K)');
    await expect(out).toContainText('Efficiency 50.0% · Work 500.0 J');
    await cold.press('Home');
    await expect(out).toContainText('Work 750.0 J · Rejected heat 250.0 J');
    await cold.press('End');
    await expect(out).toContainText('Efficiency 0.0% · Work 0.0 J · Rejected heat 1000.0 J');
  },

  async phyBall(lab) {
    const out = lab.locator('output'), radius = slider(lab, 'Radius (cm)');
    await expect(out).toContainText('Enclosed 0.125 nC · Field 450.0 N/C');
    await radius.fill('10');
    await expect(out).toContainText('Enclosed 1.000 nC · Field 900.0 N/C');
    await radius.fill('20');
    await expect(out).toContainText('Enclosed 1.000 nC · Field 225.0 N/C');
    await radius.press('Home');
    await expect(out).toContainText('Enclosed 0.000 nC · Field 0.0 N/C');
  },

  async phyCharge(lab) {
    const out = lab.locator('output'), time = slider(lab, 'Time (s)');
    await expect(out).toContainText('1.0 s · Voltage 3.79 V · Current 0.221 mA');
    await time.press('Home');
    await expect(out).toContainText('Voltage 0.00 V · Current 0.600 mA');
    await time.press('End');
    await expect(out).toContainText('Voltage 5.96 V · Current 0.004 mA');
  },

  async phyProton(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Initial force −y · Clockwise · Radius 2.09 cm');
    await choice(lab, 'Field direction').selectOption('−z (in)');
    await expect(out).toContainText('Initial force +y · Counterclockwise · Radius 2.09 cm');
    await slider(lab, 'Field (mT)').press('Home');
    await expect(out).toContainText('Radius 4.18 cm');
  },

  async phyAC(lab) {
    const out = lab.locator('output'), drive = choice(lab, 'Drive (rad/s)');
    await expect(out).toContainText('RMS current 0.277 A · Current leads by 56.3°');
    await drive.selectOption('Resonance');
    await expect(out).toContainText('316.23 rad/s · RMS current 0.500 A · Current in phase');
    await drive.selectOption('500');
    await expect(out).toContainText('RMS current 0.277 A · Current lags by 56.3°');
  },

  async phyGlass(lab) {
    const out = lab.locator('output'), angle = slider(lab, 'Incidence (degrees)');
    await expect(out).toContainText('Refraction 48.59°');
    await angle.fill('41');
    await expect(out).toContainText('Refraction 79.77°');
    await angle.press('ArrowRight');
    await expect(out).toContainText('42° · Critical angle 41.81° · Total internal reflection');
    await angle.fill('50');
    await expect(out).toContainText('Total internal reflection');
  },

  async phySlit(lab) {
    const out = lab.locator('output'), width = slider(lab, 'Width (μm)');
    await expect(out).toContainText('First minima ±10.00 mm · Central width 20.00 mm');
    await width.press('Home');
    await expect(out).toContainText('First minima ±20.00 mm · Central width 40.00 mm');
    await width.press('End');
    await expect(out).toContainText('First minima ±5.00 mm · Central width 10.00 mm');
  },
};
