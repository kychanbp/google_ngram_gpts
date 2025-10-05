// General Purpose Technology definitions with search terms and historical context

const GPT_CONFIG = [
  {
    id: 'printing-press',
    name: 'Printing Press',
    period: '1450s',
    takeoffYear: 1455,
    description: 'Movable type collapsed the cost of exact copying',
    searchTerms: [
      'printing press',
      'movable type',
      'typography',
      'printed book'
    ],
    color: '#e74c3c'
  },
  {
    id: 'steam-factory',
    name: 'Steam & Factory System',
    period: '1700s–early 1800s',
    takeoffYear: 1760,
    description: 'Inanimate power combined with precision tooling',
    searchTerms: [
      'steam engine',
      'steam power',
      'factory system',
      'manufactory',
      'mechanization',
      'textile mill'
    ],
    color: '#3498db'
  },
  {
    id: 'railways',
    name: 'Railways',
    period: '1830s–1870s',
    takeoffYear: 1830,
    description: 'High-speed, high-capacity transport integrated markets',
    searchTerms: [
      'railway',
      'railroad',
      'locomotive',
      'rail transport',
      'train'
    ],
    color: '#2ecc71'
  },
  {
    id: 'electricity-telegraph',
    name: 'Electricity & Telegraph',
    period: 'Late 1800s–early 1900s',
    takeoffYear: 1900,
    description: 'Flexible electric power and real-time communication',
    searchTerms: [
      'electricity',
      'electric power',
      'telegraph',
      'telephone',
      'dynamo',
      'electric motor',
      'chemical industry'
    ],
    color: '#f39c12'
  },
  {
    id: 'combustion-aviation',
    name: 'Internal Combustion & Aviation',
    period: 'Early–mid 1900s',
    takeoffYear: 1920,
    description: 'Cheap mobility and mass production',
    searchTerms: [
      'automobile',
      'motor car',
      'aviation',
      'airplane',
      'aeroplane',
      'petroleum',
      'gasoline',
      'mass production',
      'assembly line'
    ],
    color: '#9b59b6'
  },
  {
    id: 'computers',
    name: 'Computers & Semiconductors',
    period: '1950s–1970s',
    takeoffYear: 1965,
    description: 'Programmable logic automated calculation and control',
    searchTerms: [
      'computer',
      'semiconductor',
      'transistor',
      'integrated circuit',
      'microprocessor',
      'software'
    ],
    color: '#1abc9c'
  },
  {
    id: 'internet',
    name: 'Networks & Internet',
    period: '1980s–2000s',
    takeoffYear: 1995,
    description: 'Universal protocols and near-zero marginal cost distribution',
    searchTerms: [
      'internet',
      'world wide web',
      'email',
      'mobile phone',
      'cellular network',
      'personal computer'
    ],
    color: '#34495e'
  },
  {
    id: 'biotechnology',
    name: 'Biotechnology',
    period: '1990s–2010s',
    takeoffYear: 2010,
    description: 'Genetic engineering and genomics enabled design-based biology',
    searchTerms: [
      'biotechnology',
      'genomics',
      'gene sequencing',
      'genetic engineering',
      'recombinant DNA',
      'CRISPR'
    ],
    color: '#e67e22'
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    period: '2010s–present',
    takeoffYear: 2012,
    description: 'Deep learning and neural networks enabled data-driven automation',
    searchTerms: [
      'artificial intelligence',
      'machine learning',
      'deep learning',
      'neural network',
      'natural language processing'
    ],
    color: '#e91e63'
  }
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GPT_CONFIG };
}
