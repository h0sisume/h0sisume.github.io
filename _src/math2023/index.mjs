export const math2023 = {
  title: 'MATH2023',
  subtitle: 'Multivariable Calculus',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'saddle.svg',
    script: 'math2023.js',
    math: true,
    groups: [
      ['Geometry and curves', [
        ['vectors', 'Vectors and products'],
        ['lines', 'Lines and planes'],
        ['quadrics', 'Quadric surfaces'],
        ['motion', 'Vector functions'],
        ['length', 'Arc length and area'],
      ]],
      ['Differentiation', [
        ['limits', 'Level sets and limits'],
        ['partials', 'Partial derivatives'],
        ['chain', 'Jacobians and chain rule'],
        ['gradient', 'Directional derivatives'],
        ['tangent', 'Tangent planes'],
        ['hessian', 'Hessians and extrema'],
        ['lagrange', 'Lagrange multipliers'],
        ['operators', 'Vector operators'],
      ]],
      ['Multiple integrals', [
        ['double', 'Double integrals'],
        ['regions', 'Order of integration'],
        ['polar', 'Polar coordinates'],
        ['triple', 'Surface area and volume'],
        ['coordinates', 'Cylinders and spheres'],
      ]],
      ['Fields and circulation', [
        ['work', 'Work and line integrals'],
        ['potentials', 'Conservative fields'],
        ['green', 'Green’s theorem'],
      ]],
      ['Surfaces and flux', [
        ['surfaces', 'Parametric surfaces'],
        ['flux', 'Surface integrals'],
        ['stokes', 'Stokes and divergence'],
      ]],
    ],
    demos: {
      'Slicing a saddle': 'saddle',
      'Measuring a directional derivative': 'direction',
      'Reversing the order of integration': 'slices',
      'Counting turns around a point': 'winding',
    },
  },
};
