export const comp2012 = {
  title: 'COMP2012',
  subtitle: 'Object-Oriented C++ and Data Structures',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'objects.svg',
    script: 'comp2012.js',
    attribution: 'Study notes based on HKUST COMP2012, Object-Oriented Programming and Data Structures, Fall 2026. Lectures by Cecia Chan and Brian Mak. Tutorials by Tsz Ho Li, Lok Sang Poon, Xiaoxiao Jiang, Jian Lin, Xiaochen Ma, Yu Hang Chow, Tsz Tou Chui and Maxime Mulder.',
    groups: [
      ['Classes and objects', [
        ['const', 'Classes and const', 'Review and const'],
        ['lifetime', 'Object lifetime', 'Constructors and Destructors · Initialization and member order'],
        ['copying', 'Copy control', 'Constructors and Destructors · Copying, assignment and elision'],
        ['static', 'Static members', 'Static Methods and Data · Tutorial 5'],
      ]],
      ['Class hierarchies', [
        ['inheritance', 'Inheritance', 'Inheritance · Substitution, construction and access'],
        ['dispatch', 'Polymorphism', 'Inheritance · Virtual functions, RTTI and abstract classes'],
      ]],
      ['Resource management', [
        ['move', 'Move semantics', 'Move Semantics'],
        ['ownership', 'Smart pointers', 'Tutorial 8 · Smart Pointers in C++'],
      ]],
      ['Generic programming', [
        ['modern', 'Modern C++', 'Tutorials 6 and 7 · Useful Modern C++ Features'],
        ['callables', 'Pointers and lambdas', 'Lambda Expressions and Function Pointers · STL'],
        ['templates', 'Templates', 'Generic Programming, pp. 1–27, 71–77'],
        ['operators', 'Operators and friends', 'Generic Programming, pp. 28–70'],
        ['containers', 'STL containers', 'Standard Template Library, pp. 1–25'],
        ['iterators', 'Iterators and algorithms', 'Standard Template Library, pp. 26–54'],
      ]],
      ['Data structures', [
        ['trees', 'Binary search trees', 'Trees, Binary Trees, and Binary Search Trees'],
        ['hashing', 'Hash tables', 'Hashing'],
      ]],
      ['Workshop', [
        ['namespaces', 'Namespaces', 'Namespace · Tutorial 4'],
        ['make', 'Builds and Makefiles', 'Separate Compilation and Makefile · Tutorial 1'],
        ['debugging', 'Linux and debugging', 'Tutorial 2 · Linux and CS Lab 2 Machines · Tutorial 3 · Debugging with VS Code'],
      ]],
    ],
    demos: {
      'Construction and destruction order': 'studio',
      'Static and dynamic binding': 'binding',
      'Tracing a search and a deletion': 'bst',
      'Following a probe sequence': 'probing',
      'Reading the build graph': 'rebuild',
    },
  },
};
