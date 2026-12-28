export const comp2611 = {
  title: 'COMP2611',
  subtitle: 'Computer Organization',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'processor.svg',
    math: true,
    attribution: 'Study notes for HKUST COMP2611, Computer Organization. Based on the supplied Fall 2026 lecture notes. The explanations, tables and examples have been reorganized and rewritten as a connected reference.',
    groups: [
      ['Foundations', [
        ['organization', 'Abstraction, ISA and performance', 'Introduction · pp. 1–30'],
        ['logic', 'Bits, Boolean algebra and logic gates', 'Digital Logic · pp. 1–20'],
        ['combinational', 'Combinational circuit design', 'Digital Logic · pp. 21–39'],
        ['sequential', 'Latches, registers and clocked state', 'Digital Logic · pp. 40–59'],
      ]],
      ['Data and arithmetic', [
        ['integers', 'Unsigned and two’s-complement integers', 'Data Representation · pp. 1–15'],
        ['floating-point', 'IEEE 754 floating-point representation', 'Data Representation · pp. 16–38'],
        ['alu', 'Addition, subtraction and the ALU', 'Arithmetic · pp. 1–28'],
        ['multiply-divide', 'Multiplication and division hardware', 'Arithmetic · pp. 29–59'],
        ['fp-arithmetic', 'Floating-point arithmetic', 'Arithmetic · pp. 60–81'],
      ]],
      ['MIPS instruction set', [
        ['isa', 'RISC principles and MIPS registers', 'MIPS · pp. 1–24'],
        ['data-processing', 'Arithmetic, logic and shifts', 'MIPS · pp. 25–43'],
        ['memory-instructions', 'Loads, stores and byte order', 'MIPS · pp. 44–62'],
        ['control-flow', 'Branches, jumps and comparisons', 'MIPS · pp. 63–78'],
        ['procedures', 'MIPS procedures, stack and calling convention', 'MIPS · pp. 79–93'],
        ['encoding', 'Instruction formats and addressing modes', 'MIPS · pp. 94–103'],
      ]],
      ['Processor implementation', [
        ['single-cycle', 'Single-cycle datapath', 'Processor Part 1 · pp. 1–24'],
        ['control-unit', 'ALU and main control unit', 'Processor Part 1 · pp. 25–39'],
        ['pipeline', 'Five-stage pipelining and throughput', 'Processor Part 2 · pp. 1–30'],
        ['hazards', 'Structural, data and control hazards', 'Processor Part 2 · pp. 31–45'],
      ]],
      ['Memory hierarchy', [
        ['technology', 'Memory technologies and locality', 'Memory · pp. 1–21'],
        ['cache', 'Caches, mapping and write policies', 'Memory · pp. 22–56'],
        ['virtual-memory', 'Virtual memory and translation', 'Memory · pp. 57–69'],
      ]],
    ],
  },
};
