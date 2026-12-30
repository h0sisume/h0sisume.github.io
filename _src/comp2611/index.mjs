export const comp2611 = {
  title: 'COMP2611',
  subtitle: 'Computer Organization',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'processor.svg',
    math: true,
    script: 'comp2611.js',
    style: 'comp-labs.css',
    groups: [
      ['Foundations', [
        ['organization', 'Abstraction, ISA and performance'],
        ['logic', 'Bits, Boolean algebra and logic gates'],
        ['combinational', 'Combinational circuit design'],
        ['sequential', 'Latches, registers and clocked state'],
      ]],
      ['Data and arithmetic', [
        ['integers', 'Unsigned and two’s-complement integers'],
        ['floating-point', 'IEEE 754 floating-point representation'],
        ['alu', 'Addition, subtraction and the ALU'],
        ['multiply-divide', 'Multiplication and division hardware'],
        ['fp-arithmetic', 'Floating-point arithmetic'],
      ]],
      ['MIPS instruction set', [
        ['isa', 'RISC principles and MIPS registers'],
        ['data-processing', 'Arithmetic, logic and shifts'],
        ['memory-instructions', 'Loads, stores and byte order'],
        ['control-flow', 'Branches, jumps and comparisons'],
        ['procedures', 'MIPS procedures, stack and calling convention'],
        ['encoding', 'Instruction formats and addressing modes'],
      ]],
      ['Processor implementation', [
        ['single-cycle', 'Single-cycle datapath'],
        ['control-unit', 'ALU and main control unit'],
        ['pipeline', 'Five-stage pipelining and throughput'],
        ['hazards', 'Structural, data and control hazards'],
      ]],
      ['Memory hierarchy', [
        ['technology', 'Memory technologies and locality'],
        ['cache', 'Caches, mapping and write policies'],
        ['virtual-memory', 'Virtual memory and translation'],
      ]],
    ],
    demos: {
      'Separating carry from signed overflow': 'carry',
      'Reading one byte from a word': 'byteorder',
      'Scheduling around a load': 'pipeline',
      'Tracking a conflict miss': 'cachelines',
    },
  },
};
