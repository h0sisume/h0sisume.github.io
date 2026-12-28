export const math2121 = {
  title: 'MATH2121',
  subtitle: 'Linear Algebra',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'linear-algebra.svg',
    math: true,
    attribution: 'Study notes for MATH2121, Linear Algebra. Based on the supplied lecture note by Min Yan, December 2025. The explanations, proofs and examples have been reorganized and rewritten as a connected reference.',
    groups: [
      ['Linear systems', [
        ['systems', 'Equations and Gaussian elimination', 'Lecture note §§1.1–1.2 · pp. 7–17'],
        ['rank', 'RREF, rank and solution criteria', 'Lecture note §§1.3–1.4 · pp. 18–32'],
      ]],
      ['Euclidean spaces', [
        ['span', 'Vectors, span and independence', 'Lecture note §§2.1–2.2 · pp. 33–43'],
        ['subspaces', 'Column spaces, null spaces and solution shifts', 'Lecture note §2.3 · pp. 44–49'],
        ['basis', 'Bases, dimension and rank–nullity', 'Lecture note §2.4 · pp. 50–58'],
        ['sums', 'Sums and direct sums', 'Lecture note §2.5 · pp. 59–64'],
      ]],
      ['Linear transformations', [
        ['matrices', 'Matrices of transformations', 'Lecture note §3.1 · pp. 65–70'],
        ['maps', 'Composition, range, kernel and invertibility', 'Lecture note §§3.2–3.4 · pp. 71–86'],
        ['blocks-lu', 'Block matrices and LU decomposition', 'Lecture note §§3.5–3.6 · pp. 87–94'],
      ]],
      ['Abstract vector spaces', [
        ['abstract-spaces', 'Vector spaces and subspaces', 'Lecture note §§4.1–4.2 · pp. 95–107'],
        ['coordinates', 'Coordinates and change of basis', 'Lecture note §4.2 · pp. 108–115'],
        ['abstract-maps', 'Maps, rank–nullity and isomorphism', 'Lecture note §4.3 · pp. 116–130'],
      ]],
      ['Orthogonality', [
        ['dot-product', 'Dot products, norms and geometry', 'Lecture note §5.1 · p. 131'],
        ['orthogonal', 'Orthogonal bases and isometries', 'Lecture note §5.2 · p. 139'],
        ['projection', 'Projection, Gram–Schmidt and QR', 'Lecture note §5.3 · p. 147'],
        ['least-squares', 'Orthogonal complements, pseudoinverse and least squares', 'Lecture note §5.4 · p. 154'],
        ['inner-products', 'Inner products, adjoints and complex spaces', 'Lecture note §§5.5–5.6 · pp. 165–192'],
      ]],
      ['Determinants', [
        ['determinant', 'Determinants and their algebra', 'Lecture note §6.1 · p. 193'],
        ['det-geometry', 'Determinants as signed volume', 'Lecture note §6.2 · p. 206'],
      ]],
      ['Eigenvalues and diagonalisation', [
        ['eigen', 'Eigenvalues, eigenspaces and characteristic polynomials', 'Lecture note §7.1 · p. 211'],
        ['diagonalisation', 'Diagonalisation and Cayley–Hamilton', 'Lecture note §7.1 · pp. 211–228'],
        ['symmetric', 'Symmetric matrices and quadratic forms', 'Lecture note §7.2 · p. 229'],
        ['svd', 'Singular value decomposition', 'Lecture note §7.2 · pp. 229–235'],
        ['complex-spectral', 'Normal, Hermitian and unitary diagonalisation', 'Lecture note §7.3 · p. 236'],
      ]],
    ],
  },
};
