import { expect } from '@playwright/test';

const slider = (lab, name) => lab.getByRole('slider', { name, exact: true });
const choice = (lab, name) => lab.getByRole('combobox', { name, exact: true });

export const scenarios = {
  async eeDivider(lab) {
    const out = lab.locator('output'), load = choice(lab, 'Load (kΩ)');
    await expect(out).toContainText('Output 2.00 V · Source 1.333 mA');
    await load.selectOption('Open');
    await expect(out).toContainText('Output 3.00 V · Source 1.000 mA · Load power 0.000 mW');
    await load.selectOption('1');
    await expect(out).toContainText('Output 1.20 V');
  },
  async eeNode(lab) {
    const out = lab.locator('output'), b = slider(lab, 'Source B (V)');
    await expect(out).toContainText('X = 5.00 V · B supplies 1.00 mA');
    await b.fill('4.5');
    await expect(out).toContainText('B carries 0.00 mA');
    await b.fill('3');
    await expect(out).toContainText('X = 4.00 V · B absorbs 1.00 mA');
  },
  async eeClamp(lab) {
    const out = lab.locator('output'), input = slider(lab, 'Input (V)');
    await expect(out).toContainText('Output 5.10 V · Zener 2.20 mA · Knee at 6.80 V');
    await input.fill('6');
    await expect(out).toContainText('Output 4.50 V · Zener 0.00 mA');
    await choice(lab, 'Load (kΩ)').selectOption('1');
    await input.fill('9');
    await expect(out).toContainText('Output 4.50 V · Zener 0.00 mA · Knee at 10.20 V');
  },
  async eeBjt(lab) {
    const out = lab.locator('output'), input = slider(lab, 'Input (V)');
    await expect(out).toContainText('Base 20 μA · Collector 2.0 mA · Output 3.00 V');
    await input.fill('0.7');
    await expect(out).toContainText('Cutoff');
    await input.fill('1.18');
    await expect(out).toContainText('Saturation');
    await input.press('End');
    await expect(out).toContainText('Base 130 μA · Collector 4.8 mA · Output 0.20 V');
  },
  async eeBridge(lab) {
    const out = lab.locator('output'), mode = choice(lab, 'Command');
    await expect(out).toContainText('A − B = 12 V');
    await mode.selectOption('Reverse');
    await expect(out).toContainText('A − B = -12 V');
    await mode.selectOption('Brake');
    await expect(out).toContainText('A 0 V · B 0 V');
    await mode.selectOption('Coast');
    await expect(out).toContainText('A and B floating');
  },
  async eePulse(lab) {
    const out = lab.locator('output'), duty = slider(lab, 'Duty (%)');
    await expect(out).toContainText('Mean 3.00 V · RMS 6.00 V · Pulsed 0.300 W · Steady 0.075 W');
    await duty.press('Home');
    await expect(out).toContainText('Pulsed 0.000 W · Steady 0.000 W');
    await duty.press('End');
    await expect(out).toContainText('Pulsed 1.200 W · Steady 1.200 W');
  },
  async eeLight(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('4.00 V · High');
    await choice(lab, 'LDR position').selectOption('Top');
    await expect(out).toContainText('1.00 V · Low');
    await slider(lab, 'LDR (kΩ)').fill('10');
    await expect(out).toContainText('2.50 V · High');
  },
  async eeCarry(lab) {
    const out = lab.locator('output'), clock = slider(lab, 'Clocks');
    await clock.fill('3');
    await expect(out).toContainText('Carry in 0 · Sum bit 0 · Carry out 1');
    await clock.press('End');
    await expect(out).toContainText('Carry in 1 · Sum bit 0 · Carry out 1 · 10011 = 19');
  },
  async eeRoute(lab) {
    const out = lab.locator('output'), bumper = choice(lab, 'Bumper');
    await expect(out).toContainText('Choose left · Junctions 1');
    await bumper.selectOption('Pressed');
    await expect(out).toContainText('Stop · Junctions 0');
    await bumper.selectOption('Released');
    await slider(lab, 'Sample').fill('5');
    await expect(out).toContainText('Hold left · Junctions 1');
    await slider(lab, 'Sample').fill('8');
    await expect(out).toContainText('Choose right · Junctions 2');
  },
  async mlSigns(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Perfect 2 · Complexity 0.500');
    await choice(lab, 'Inputs').selectOption('AAAA');
    await expect(out).toContainText('Perfect 2 · Complexity 0.375');
    await choice(lab, 'Inputs').selectOption('ABCD');
    await expect(out).toContainText('Perfect 16 · Complexity 1.000');
  },

  async mlShrink(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Ridge 1.50, -0.50 · Lasso 2.00, 0.00');
    await slider(lab, 'Penalty × 10').press('End');
    await expect(out).toContainText('Ridge 0.60, -0.20 · Lasso 0.00, 0.00');
    await slider(lab, 'Penalty × 10').press('Home');
    await expect(out).toContainText('Ridge 3.00, -1.00 · Lasso 3.00, -1.00');
  },

  async mlTemp(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('P(true) = 0.2857 · Loss 1.2528');
    await choice(lab, 'True class').selectOption('1');
    await expect(out).toContainText('Winner 1 · P(true) = 0.5714');
    await slider(lab, 'Temperature × 10').press('Home');
    await expect(out).toContainText('Winner 1 · P(true) = 0.9990 · Loss 0.0010');
  },

  async mlGain(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Leaf values -2.00, 2.00 · Gain 11.00 · Split');
    await slider(lab, 'Rows on left').press('Home');
    await expect(out).toContainText('Gain 5.00');
    await slider(lab, 'Leaf L2 (λ)').press('Home');
    await expect(out).toContainText('Gain 9.67');
    await slider(lab, 'Leaf cost (γ)').press('End');
    await expect(out).toContainText('Gain -14.33 · Keep parent');
  },

  async mlLloyd(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('SSE 21.17');
    await choice(lab, 'Start').selectOption('4 and 10');
    await expect(out).toContainText('SSE 17.00');
    await choice(lab, 'Stage').selectOption('Initial');
    await expect(out).toContainText('SSE 26.00');
  },

  async mlPlane(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Retained 50.0% · Squared error 5.00');
    await slider(lab, 'Angle (degrees)').press('Home');
    await expect(out).toContainText('Retained 80.0% · Squared error 2.00');
    await slider(lab, 'Angle (degrees)').press('End');
    await expect(out).toContainText('Retained 20.0% · Squared error 8.00');
  },

  async mlField(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Field 8 × 8 · Jump 2');
    await slider(lab, 'Pool stride').press('Home');
    await expect(out).toContainText('Field 6 × 6 · Jump 1');
    await choice(lab, 'Last kernel').selectOption('5');
    await slider(lab, 'Pool stride').press('End');
    await expect(out).toContainText('Field 12 × 12 · Jump 2');
  },

  async mlMask(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Context 3.00');
    await slider(lab, 'Query position').press('Home');
    await expect(out).toContainText('Context 1.00');
    await choice(lab, 'Access').selectOption('Full');
    await expect(out).toContainText('Context 7.00');
  },

  async mlClip(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Raw 3.00 · Objective 2.40');
    await choice(lab, 'Advantage').selectOption('-2');
    await expect(out).toContainText('Raw -3.00 · Objective -3.00');
    await slider(lab, 'Ratio (%)').press('Home');
    await expect(out).toContainText('Objective -1.60');
  },

  async mlNoise(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Sum 1.342 · SNR 4.00');
    await slider(lab, 'Retained (%)').press('Home');
    await expect(out).toContainText('Sum -0.795 · SNR 0.01');
    await slider(lab, 'Retained (%)').press('End');
    await expect(out).toContainText('Sum 1.890 · SNR 99.00');
  },

  async netTrain(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('First arrival 9 ms · Last arrival 12 ms');
    await slider(lab, 'Packets').press('Home');
    await expect(out).toContainText('Last arrival 9 ms');
    await slider(lab, 'Propagation (ms)').press('Home');
    await expect(out).toContainText('Last arrival 3 ms');
  },

  async netCache(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('6.00 Mb/s · Utilization 40.0% · Mean 210 ms');
    await slider(lab, 'Hit rate (%)').press('End');
    await expect(out).toContainText('Utilization 0.0% · Mean 10 ms');
    await slider(lab, 'Hit rate (%)').press('Home');
    await expect(out).toContainText('Utilization 80.0% · Mean 410 ms');
  },

  async netBuffer(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Stall 1.00 s · After 4.00 s');
    await slider(lab, 'Buffered (s)').press('ArrowRight');
    await expect(out).toContainText('Stall 0.00 s · After 4.00 s');
    await slider(lab, 'Goodput (Mb/s)').press('End');
    await expect(out).toContainText('Fetch 2.40 s · Stall 0.00 s · After 7.60 s');
    await slider(lab, 'Encoding (Mb/s)').press('Home');
    await expect(out).toContainText('After 9.60 s');
  },

  async netGap(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Resent 4 · Total sends 10');
    await choice(lab, 'Protocol').selectOption('SR');
    await expect(out).toContainText('Buffered 3 · Resent 1 · Total sends 7');
    await slider(lab, 'Lost packet').press('End');
    await choice(lab, 'Protocol').selectOption('GBN');
    await expect(out).toContainText('Buffered 0 · Resent 1 · Total sends 7');
  },

  async netReno(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Round 7 · cwnd 5 MSS · Threshold 5 MSS');
    await choice(lab, 'Signal').selectOption('Timeout');
    await expect(out).toContainText('cwnd 1 MSS · Threshold 5 MSS');
    await slider(lab, 'Round').press('End');
    await expect(out).toContainText('cwnd 7 MSS');
    await choice(lab, 'Signal').selectOption('No loss');
    await expect(out).toContainText('cwnd 16 MSS · Threshold 8 MSS');
  },

  async netMtu(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Offsets 0, 185, 370 · Total 3660 bytes');
    await choice(lab, 'Payload (bytes)').selectOption('1480');
    await expect(out).toContainText('Pieces 1 · Offsets 0 · Total 1500 bytes');
    await choice(lab, 'Payload (bytes)').selectOption('1481');
    await expect(out).toContainText('Pieces 2 · Offsets 0, 185 · Total 1521 bytes');
    await choice(lab, 'MTU').selectOption('1280');
    await expect(out).toContainText('Offsets 0, 157');
  },

  async netPrefix(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('01000110 · /28 → C');
    await slider(lab, 'Last byte').press('End');
    await expect(out).toContainText('11111111 · /24 → A');
    await choice(lab, 'Network').selectOption('192.0.2');
    await expect(out).toContainText('/0 → D');
  },

  async netPaths(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('A → B → C → D · Cost 5 · Final');
    await slider(lab, 'BC cost').press('End');
    await expect(out).toContainText('A → B → D · Cost 7 · Final');
    await slider(lab, 'Settled').press('Home');
    await expect(out).toContainText('Settled A · D unknown · Tentative');
  },

  async netSlots(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Slotted 42.19% · Pure 17.80%');
    await slider(lab, 'Attempt (%)').press('End');
    await expect(out).toContainText('Slotted 0.00% · Pure 0.00%');
    await slider(lab, 'Stations').press('Home');
    await expect(out).toContainText('Slotted 100.00% · Pure 100.00%');
  },

  async netSwitch(lab) {
    const out = lab.locator('output');
    const frame = slider(lab, 'Frame');
    await expect(out).toContainText('Learn A on 1 · Flood · Output 2, 3');
    await frame.press('ArrowRight');
    await expect(out).toContainText('Learn B on 2 · Forward · Output 1');
    await frame.press('End');
    await expect(out).toContainText('A → All · Learn A on 1 · Flood');
    await frame.press('ArrowLeft');
    await expect(out).toContainText('D → A · Learn D on 1 · Filter · Output none');
  },

  async cpuQueue(lab) {
    const out = lab.locator('output');
    const quantum = slider(lab, 'RR quantum');
    await expect(out).toContainText('Mean wait = 3.33 · Mean response = 1.00');
    await quantum.press('End');
    await expect(out).toContainText('Completion A/B/C = 6/9/10');
    await choice(lab, 'Policy').selectOption('SRTF');
    await expect(quantum).toBeDisabled();
    await expect(out).toContainText('Mean wait = 1.67 · Mean response = 0.00 · Completion A/B/C = 10/5/3');
  },

  async lostUpdate(lab) {
    const step = slider(lab, 'Step');
    const out = lab.locator('output');
    await step.press('Home');
    await expect(out).toContainText('Shared = 7 · Ready');
    await step.press('End');
    await expect(out).toContainText('Shared = 8 · Lost update');
    await choice(lab, 'Order').selectOption('Serial');
    await expect(out).toContainText('Shared = 9 · Both counted');
  },

  async bankerGrant(lab) {
    const out = lab.locator('output');
    const x = slider(lab, 'Request X');
    await expect(out).toContainText('A requests (1, 0) · Unsafe · Roll back');
    await x.press('ArrowRight');
    await expect(out).toContainText('Wait · Unavailable');
    await x.press('End');
    await expect(out).toContainText('Reject · Exceeds claim');
    await x.fill('1');
    await choice(lab, 'Caller').selectOption('B');
    await expect(out).toContainText('B requests (1, 0) · Safe · B → A → C');
    await slider(lab, 'Request Y').press('ArrowRight');
    await expect(out).toContainText('B requests (1, 1) · Safe');
  },

  async pageLookup(lab) {
    const address = slider(lab, 'Address');
    const out = lab.locator('output');
    await address.fill('15');
    await expect(out).toContainText('Physical byte = 95');
    await address.press('ArrowRight');
    await expect(out).toContainText('Page 1 · Offset 0 · Frame 2 · Physical byte = 32');
    await choice(lab, 'Access').selectOption('Write');
    await address.press('ArrowLeft');
    await expect(out).toContainText('Protection fault');
    await address.fill('32');
    await expect(out).toContainText('Page fault · Fetch page');
    await address.press('End');
    await expect(out).toContainText('Unmapped');
  },

  async pageTrace(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('FIFO · 3 frames · Faults = 9/12');
    await slider(lab, 'Frames').press('ArrowRight');
    await expect(out).toContainText('FIFO · 4 frames · Faults = 10/12');
    await choice(lab, 'Policy').selectOption('LRU');
    await expect(out).toContainText('Faults = 8/12');
    await choice(lab, 'Policy').selectOption('OPT');
    await expect(out).toContainText('Faults = 6/12');
    await slider(lab, 'References').press('Home');
    await expect(out).toContainText('Faults = 1/1 · Page 1 · Fill empty frame');
  },

  async diskArm(lab) {
    const policy = choice(lab, 'Policy');
    const direction = choice(lab, 'Direction');
    const out = lab.locator('output');
    await expect(out).toContainText('LOOK · Travel = 120');
    await direction.selectOption('Down');
    await expect(out).toContainText('Travel = 102 cylinders · 40 → 35 → 12');
    await direction.selectOption('Up');
    await policy.selectOption('C-SCAN');
    await expect(out).toContainText('Travel = 193 cylinders · 40 → 57 → 70 → 86 → 99 → 0 → 12 → 35');
    await policy.selectOption('SSTF');
    await expect(direction).toBeDisabled();
    await expect(out).toContainText('Travel = 130');
  },

  async inodePath(lab) {
    const block = choice(lab, 'Logical block');
    const out = lab.locator('output');
    await expect(out).toContainText('Double indirect · Slots 0 → 0 · Reads = 3');
    await block.selectOption('11');
    await expect(out).toContainText('Direct · Slot 11 · Reads = 1');
    await block.selectOption('1035');
    await expect(out).toContainText('Single indirect · Slots 1023 · Reads = 2');
    await block.selectOption('2063');
    await expect(out).toContainText('Double indirect · Slots 1 → 3');
    await block.selectOption('1049612');
    await expect(out).toContainText('Triple indirect · Slots 0 → 0 → 0 · Reads = 4');
  },

  async accessCell(lab) {
    const out = lab.locator('output');
    await expect(out).toContainText('Preview · Read on Draft · Allowed');
    await choice(lab, 'Operation').selectOption('Print');
    await choice(lab, 'Object').selectOption('Printer');
    await expect(out).toContainText('Preview · Print on Printer · Denied');
    await choice(lab, 'Domain').selectOption('Spooler');
    await expect(out).toContainText('Spooler · Print on Printer · Allowed');
  },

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
