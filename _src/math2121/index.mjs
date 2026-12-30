export const math2121 = {
  title: 'MATH2121',
  subtitle: 'Linear Algebra',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'linear-algebra.svg',
    math: true,
    script: 'math2121.js',
    groups: [
      ['Linear systems', [
        ['systems', 'Equations and Gaussian elimination'],
        ['rank', 'RREF, rank and solution criteria'],
      ]],
      ['Euclidean spaces', [
        ['span', 'Vectors, span and independence'],
        ['subspaces', 'Column spaces, null spaces and solution shifts'],
        ['basis', 'Bases, dimension and rank–nullity'],
        ['sums', 'Sums and direct sums'],
      ]],
      ['Linear transformations', [
        ['matrices', 'Matrices of transformations'],
        ['maps', 'Composition, range, kernel and invertibility'],
        ['blocks-lu', 'Block matrices and LU decomposition'],
      ]],
      ['Abstract vector spaces', [
        ['abstract-spaces', 'Vector spaces and subspaces'],
        ['coordinates', 'Coordinates and change of basis'],
        ['abstract-maps', 'Maps, rank–nullity and isomorphism'],
      ]],
      ['Orthogonality', [
        ['dot-product', 'Dot products, norms and geometry'],
        ['orthogonal', 'Orthogonal bases and isometries'],
        ['projection', 'Projection, Gram–Schmidt and QR'],
        ['least-squares', 'Orthogonal complements, pseudoinverse and least squares'],
        ['inner-products', 'Inner products, adjoints and complex spaces'],
      ]],
      ['Determinants', [
        ['determinant', 'Determinants and their algebra'],
        ['det-geometry', 'Determinants as signed volume'],
      ]],
      ['Eigenvalues and diagonalisation', [
        ['eigen', 'Eigenvalues, eigenspaces and characteristic polynomials'],
        ['diagonalisation', 'Diagonalisation and Cayley–Hamilton'],
        ['symmetric', 'Symmetric matrices and quadratic forms'],
        ['svd', 'Singular value decomposition'],
        ['complex-spectral', 'Normal, Hermitian and unitary diagonalisation'],
      ]],
    ],
    demos: {
      'One pivot, three possible outcomes': 'rankCases',
      'Fitting a line to three measurements': 'lineFit',
      'Changing orientation without changing the base': 'signedArea',
      'Finding a direction that survives a transformation': 'eigenDirection',
    },
  },
};
