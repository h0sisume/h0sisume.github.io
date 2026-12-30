export const comp2211 = {
  title: 'COMP2211',
  subtitle: 'Introduction to Artificial Intelligence',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'ai.svg',
    math: true,
    script: 'comp2211.js',
    style: 'comp-labs.css',
    groups: [
      ['Foundations', [
        ['foundations', 'What artificial intelligence studies'],
        ['data', 'Representing a learning problem'],
      ]],
      ['Probabilistic and classical learning', [
        ['bayes', "Bayes' rule and Naive Bayes"],
        ['knn', 'Nearest neighbours and evaluation'],
        ['clustering', 'K-means and principal components'],
      ]],
      ['Neural networks', [
        ['perceptron', 'Neurons and the perceptron'],
        ['backprop', 'MLPs and backpropagation'],
        ['networks', 'Designing neural networks'],
      ]],
      ['Computer vision', [
        ['images', 'Digital images and transformations'],
        ['filters', 'Enhancement, convolution and morphology'],
        ['cnn', 'Convolutional neural networks'],
      ]],
      ['Tools and reasoning', [
        ['pytorch', 'PyTorch tensors and training'],
        ['minimax', 'Minimax and alpha-beta search'],
      ]],
      ['Responsible AI', [
        ['ethics', 'Ethics, fairness and governance'],
      ]],
    ],
    demos: {
      'When one neighbour disagrees with three': 'neighbours',
      'Following a point across the cluster boundary': 'centroids',
      'Measuring a vertical edge': 'sobel',
      'Skipping a leaf without changing the decision': 'pruning',
    },
  },
};
