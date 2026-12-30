export const comp2012 = {
  title: 'COMP2012',
  subtitle: 'Object-Oriented C++ and Data Structures',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'objects.svg',
    script: 'comp2012.js',
    groups: [
      ['Classes and objects', [
        ['const', 'Classes and const'],
        ['lifetime', 'Object lifetime'],
        ['copying', 'Copy control'],
        ['static', 'Static members'],
      ]],
      ['Class hierarchies', [
        ['inheritance', 'Inheritance'],
        ['dispatch', 'Polymorphism'],
      ]],
      ['Resource management', [
        ['move', 'Move semantics'],
        ['ownership', 'Smart pointers'],
      ]],
      ['Generic programming', [
        ['modern', 'Modern C++'],
        ['callables', 'Pointers and lambdas'],
        ['templates', 'Templates'],
        ['operators', 'Operators and friends'],
        ['containers', 'STL containers'],
        ['iterators', 'Iterators and algorithms'],
      ]],
      ['Data structures', [
        ['trees', 'Binary search trees'],
        ['hashing', 'Hash tables'],
      ]],
      ['Workshop', [
        ['namespaces', 'Namespaces'],
        ['make', 'Builds and Makefiles'],
        ['debugging', 'Linux and debugging'],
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
