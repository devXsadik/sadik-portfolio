// The homepage "how it works" panel and the numbers under it. Every line comes
// from the matching case study in content/projects; update both together.
export const SHOWCASE = [
  {
    slug: 'aegis',
    file: 'aegis',
    input: 'Camera frame',
    stages: [
      ['Detect', 'People, vehicles and weapons, with YOLOv8'],
      ['Track', 'Follow each one across frames'],
      ['Recognise', 'Compare faces with the watchlist'],
      ['Check behaviour', 'Loitering, pose, number plates'],
      ['Analyse', 'Heatmaps, dwell time, line crossings'],
      ['Alert', 'Evidence snapshot with GPS position'],
    ],
    result: 'Operator alerted in real time',
  },
  {
    slug: 'ticket-analyzer',
    file: 'ticket-analyzer',
    input: 'Customer complaint',
    stages: [
      ['Sanitise', 'Strip prompt-injection phrases'],
      ['Match', 'Find the transaction, or return nothing'],
      ['Weigh evidence', 'Consistent, inconsistent or insufficient'],
      ['Classify', '8 case types, 6 departments'],
      ['Write', 'A model polishes the language only'],
      ['Scan', 'Never promises a refund'],
    ],
    result: 'Rules-only path answers in under 50 ms',
  },
  {
    slug: 'computepulse',
    file: 'computepulse',
    input: '796,582 GPU cluster jobs',
    stages: [
      ['Train', 'Tuned LightGBM on real Alibaba data'],
      ['Predict', 'Chance that an instance fails'],
      ['Explain', 'SHAP values for every prediction'],
      ['Place', 'Rank 1,723 machines for a new job'],
      ['Save', 'Flag under-used hardware'],
    ],
    result: 'ROC-AUC 0.924, against 0.405 for simple rules',
  },
];

export const METRICS = [
  { value: 796582, label: 'real jobs behind ComputePulse' },
  { value: 0.924, decimals: 3, label: 'ROC-AUC predicting failures' },
  { value: 200, suffix: '+', label: 'automated tests in Aegis' },
  { value: 50, prefix: '<', suffix: ' ms', label: 'TicketAnalyzer rules path' },
];
