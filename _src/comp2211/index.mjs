export const comp2211 = {
  title: 'COMP2211',
  subtitle: 'Introduction to Artificial Intelligence',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'ai.svg',
    math: true,
    attribution: 'Study notes for HKUST COMP2211, Introduction to Artificial Intelligence. Based on Lectures 0-11 and the supplied supplementary notes by Dr Desmond Tsoi and Dr Huiru Xiao. The explanations and examples have been reorganized and rewritten.',
    groups: [
      ['Foundations', [
        ['foundations', 'What artificial intelligence studies', 'Lecture 0 Logistics · Lecture 1 Introduction'],
        ['data', 'Representing a learning problem', 'Lecture 0 Logistics · Lecture 1 Introduction'],
      ]],
      ['Probabilistic and classical learning', [
        ['bayes', "Bayes' rule and Naive Bayes", "Lecture 2 Naive Bayes · Supplements Bayes' Theorem Proof and Naive Bayes Problem"],
        ['knn', 'Nearest neighbours and evaluation', 'Lecture 3 K-nearest Neighbors · Supplements KNN Square Root of N and KNN Standard Deviation'],
        ['clustering', 'K-means and principal components', 'Lecture 4 K-means Clustering · Supplements K-means Clustering Convergence and PCA'],
      ]],
      ['Neural networks', [
        ['perceptron', 'Neurons and the perceptron', 'Lecture 5 ANN Neurons'],
        ['backprop', 'MLPs and backpropagation', 'Lecture 6 ANN MLP · Supplement MLP Back-propagation'],
        ['networks', 'Designing neural networks', 'Lecture 6 ANN MLP · Lecture 9 PyTorch'],
      ]],
      ['Computer vision', [
        ['images', 'Digital images and transformations', 'Lecture 7 Image Processing · Supplement More Image Processing'],
        ['filters', 'Enhancement, convolution and morphology', 'Lecture 7 Image Processing · Supplement More Image Processing'],
        ['cnn', 'Convolutional neural networks', 'Lecture 8 CNN'],
      ]],
      ['Tools and reasoning', [
        ['pytorch', 'PyTorch tensors and training', 'Lecture 9 PyTorch'],
        ['minimax', 'Minimax and alpha-beta search', 'Lecture 10 Minimax'],
      ]],
      ['Responsible AI', [
        ['ethics', 'Ethics, fairness and governance', 'Lecture 11 Ethics'],
      ]],
    ],
  },
};
