import { expect } from '@playwright/test';

export const scenarios = {
  async neighbours(lab) {
    const k = lab.getByRole('combobox', { name: 'K', exact: true });
    await k.selectOption('1');
    await expect(lab.locator('output')).toContainText('(4, 3) → Square');
    await k.selectOption('3');
    await expect(lab.locator('output')).toContainText('(4, 3) → Circle');
    await lab.getByRole('slider', { name: 'Query x' }).fill('8');
    await expect(lab.locator('output')).toContainText('(8, 3) → Square');
  },
  async centroids(lab) {
    const step = lab.getByRole('slider', { name: 'Step' });
    await step.fill('2');
    await expect(lab.locator('output')).toContainText('Reassign 4 · SSE = 25.75');
    await step.fill('4');
    await expect(lab.locator('output')).toContainText('Stable groups · SSE = 16');
    await lab.getByRole('button', { name: 'Reset' }).click();
    await expect(lab.locator('output')).toContainText('SSE = 88');
  },
  async sobel(lab) {
    await expect(lab.locator('output')).toContainText('= 480 · Magnitude = 480');
    await lab.getByRole('combobox', { name: 'Mode' }).selectOption({ label: 'Convolution' });
    await expect(lab.locator('output')).toContainText('= -480 · Magnitude = 480');
    await lab.getByRole('slider', { name: 'Right intensity' }).fill('40');
    await expect(lab.locator('output')).toContainText('Magnitude = 0');
  },
  async pruning(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('left · Value 5 · 3 leaves read');
    await lab.getByRole('combobox', { name: 'Visit first' }).selectOption({ label: 'Fixed 9' });
    await expect(result).toContainText('left · Value 5 · 4 leaves read');
    await lab.getByRole('slider', { name: 'Score' }).fill('10');
    await expect(result).toContainText('right · Value 9');
  },
  async carry(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Carry 0 · Signed (7) + (1) = 8 · Overflow');
    await lab.getByRole('slider', { name: 'A', exact: true }).fill('15');
    await expect(result).toContainText('Carry 1 · Signed (-1) + (1) = 0 · Fits');
  },
  async byteorder(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('0xAB · lbu = 171 · lb = -85');
    await lab.getByRole('combobox', { name: 'Byte order' }).selectOption('big');
    await expect(result).toContainText('0x23 · lbu = 35 · lb = 35');
    await lab.getByRole('slider', { name: 'Offset' }).fill('0');
    await expect(result).toContainText('0x81 · lbu = 129 · lb = -127');
  },
  async pipeline(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('EX bubble');
    await lab.getByRole('combobox', { name: 'Order' }).selectOption('ACB');
    await expect(result).toContainText('Cycle 4 of 7 · ID B / EX C / MEM A');
    await lab.getByRole('slider', { name: 'Cycle' }).press('ArrowRight');
    await expect(result).toContainText('EX B / MEM C / WB A');
  },
  async cachelines(lab) {
    const result = lab.locator('output');
    await expect(result).toContainText('Miss, evict block 4 · Hits 1/4');
    await lab.getByRole('combobox', { name: 'Mapping' }).selectOption('2');
    await expect(result).toContainText('Hit · Hits 2/4');
    await lab.getByRole('slider', { name: 'Read' }).fill('7');
    await expect(result).toContainText('Miss, evict block 0 · Hits 3/7');
  },
  async loanLinks(lab) {
    const result = lab.locator('output');
    const link = name => lab.getByRole('button', { name, exact: true });
    await expect(result).toContainText('Valid snapshot');
    await link('Ada borrows C').press('Space');
    await expect(link('Ada borrows C')).toHaveAttribute('aria-pressed', 'true');
    await expect(result).toContainText('Ada exceeds the limit · Camera C has two borrowers');
    await link('Bo borrows C').click();
    await expect(result).toHaveText('Ada: 3/2 · Bo: 0/2 · Ada exceeds the limit');
    await link('Ada borrows A').click();
    await expect(result).toContainText('Valid snapshot');
  },
  async loanState(lab) {
    const send = name => lab.getByRole('button', { name, exact: true }).click();
    const result = lab.locator('output');
    await send('Hold');
    await send('Borrow as Bo');
    await expect(result).toContainText('Held for Ada · Refused, only Ada may collect');
    await send('Expire');
    await send('Borrow as Bo');
    await expect(result).toContainText('On loan to Bo');
    await send('Expire');
    await expect(result).toContainText('On loan to Bo · No transition');
    await send('Return');
    await send('Hold');
    await send('Borrow as Ada');
    await expect(result).toContainText('On loan to Ada');
  },
  async pathSuite(lab) {
    const toggle = name => lab.getByRole('button', { name, exact: true }).click();
    const result = lab.locator('output');
    await expect(result).toContainText('Branch outcomes: 4/4 · Paths: 2/4 · Fault still hidden');
    await toggle('Delivery only');
    await expect(result).toContainText('Paths: 3/4 · Delivery only fails: expected 5, got 8');
    await toggle('Tripod only');
    await expect(result).toContainText('Paths: 4/4');
    for (const name of ['Neither', 'Tripod only', 'Delivery only', 'Both']) await toggle(name);
    await expect(result).toContainText('Branch outcomes: 0/4 · Paths: 0/4 · No cases selected');
  },
  async functionPoints(lab) {
    const reports = lab.getByRole('combobox', { name: 'Reports' });
    const influence = lab.getByRole('slider', { name: 'Influence total' });
    const result = lab.locator('output');
    await expect(result).toContainText('FP = 53.00 · 10.60 person-months');
    await reports.selectOption({ label: 'Complex' });
    await influence.press('End');
    await expect(result).toContainText('U = 57 · T = 70 · Factor = 1.35 · FP = 76.95');
    await reports.selectOption({ label: 'Simple' });
    await influence.press('Home');
    await expect(result).toContainText('U = 51 · T = 0 · Factor = 0.65 · FP = 33.15');
  },
  async criticalPath(lab) {
    const kiosk = lab.getByRole('slider', { name: 'B Kiosk' });
    const result = lab.locator('output');
    await expect(result).toContainText('Slack B = 2, C = 0 · Finish: day 12 · Critical: A–C–D–E');
    await kiosk.fill('6');
    await expect(result).toContainText('Slack B = 0, C = 0 · Finish: day 12 · Critical: A–B–D–E and A–C–D–E');
    await kiosk.press('ArrowRight');
    await expect(result).toContainText('Slack B = 0, C = 1 · Finish: day 13 · Critical: A–B–D–E');
  },
};
