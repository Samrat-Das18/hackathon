import type { Field, NdviPoint, RecommendationItem } from '@/types';

// All values in this file are SAMPLE / DEMO DATA for the hackathon MVP.
// They will be replaced by real responses from the Python Flask ML backend.

export const DEMO_FIELDS: Field[] = [
  {
    id: 'field-a',
    name: 'Field A',
    region: 'West Bengal',
    crop: 'Rice',
    areaHectares: 42,
    ndvi: 0.72,
    category: 'Healthy',
    healthyPercentage: 78,
    moderatePercentage: 15,
    stressedPercentage: 7,
    lastAnalyzed: '2026-12-10',
  },
  {
    id: 'field-b',
    name: 'Field B',
    region: 'Punjab',
    crop: 'Wheat',
    areaHectares: 51,
    ndvi: 0.58,
    category: 'Moderate',
    healthyPercentage: 54,
    moderatePercentage: 28,
    stressedPercentage: 18,
    lastAnalyzed: '2026-12-09',
  },
  {
    id: 'field-c',
    name: 'Field C',
    region: 'Maharashtra',
    crop: 'Cotton',
    areaHectares: 32,
    ndvi: 0.34,
    category: 'Stressed',
    healthyPercentage: 26,
    moderatePercentage: 31,
    stressedPercentage: 43,
    lastAnalyzed: '2026-12-08',
  },
];

export const DEMO_OVERVIEW = {
  totalAreaHectares: 125,
  healthyPercentage: 61,
  stressedPercentage: 21,
  moderatePercentage: 18,
  summary:
    'Most monitored areas are showing healthy vegetation. Field C in Maharashtra needs attention.',
  lastAnalysisDate: '2026-12-10',
};

export const DEMO_NDVI_TREND: NdviPoint[] = [
  { date: 'Oct 15', ndvi: 0.48 },
  { date: 'Nov 01', ndvi: 0.55 },
  { date: 'Nov 15', ndvi: 0.61 },
  { date: 'Dec 01', ndvi: 0.63 },
  { date: 'Dec 10', ndvi: 0.66 },
];

export const DEMO_HEALTH_COMPARISON = [
  { date: 'Aug', healthy: 52, moderate: 30, stressed: 18 },
  { date: 'Sep', healthy: 55, moderate: 28, stressed: 17 },
  { date: 'Oct', healthy: 58, moderate: 26, stressed: 16 },
  { date: 'Nov', healthy: 60, moderate: 24, stressed: 16 },
  { date: 'Dec', healthy: 61, moderate: 18, stressed: 21 },
];

export const DEMO_ACTIVITY = [
  { id: 1, message: 'Field A analyzed — vegetation healthy', time: 'Dec 10, 09:24', type: 'success' as const },
  { id: 2, message: 'Field B analyzed — moderate vegetation detected', time: 'Dec 09, 14:02', type: 'warning' as const },
  { id: 3, message: 'Field C analyzed — potential crop stress detected', time: 'Dec 08, 11:47', type: 'danger' as const },
  { id: 4, message: 'Satellite capture scheduled for all fields', time: 'Dec 07, 06:00', type: 'info' as const },
];

export const DEMO_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'rec-1',
    fieldId: 'field-c',
    fieldName: 'Field C',
    issue: 'Low vegetation index across the western section',
    reason:
      'The latest satellite reading shows an NDVI of 0.34, well below the healthy range for cotton at this growth stage.',
    action:
      'Walk the western section and check soil moisture. Compare the crop with nearby healthy patches before irrigating.',
    priority: 'High',
    ndvi: 0.34,
    category: 'Stressed',
    concerns: ['Potential water stress', 'Possible irrigation issues'],
  },
  {
    id: 'rec-2',
    fieldId: 'field-b',
    fieldName: 'Field B',
    issue: 'Uneven vegetation growth',
    reason:
      'NDVI of 0.58 with 18% of the area flagged as potentially stressed, suggesting uneven growth across the field.',
    action:
      'Inspect the flagged zones for drainage or seeding problems and compare them with the healthier northern rows.',
    priority: 'Medium',
    ndvi: 0.58,
    category: 'Moderate',
    concerns: ['Uneven vegetation growth', 'Unusual vegetation changes'],
  },
  {
    id: 'rec-3',
    fieldId: 'field-a',
    fieldName: 'Field A',
    issue: 'Routine monitoring — no action needed',
    reason:
      'NDVI of 0.72 is within the healthy range. Continue the current irrigation and nutrition schedule.',
    action: 'Continue regular monitoring and the next scheduled satellite capture.',
    priority: 'Low',
    ndvi: 0.72,
    category: 'Healthy',
    concerns: [],
  },
];

export const DEMO_INSPECTION_TIPS = [
  'Inspect areas showing unusually low vegetation index values.',
  'Check for visible signs of crop stress such as yellowing leaves or stunted growth.',
  'Compare affected areas with nearby healthy vegetation to spot differences.',
  'Re-check flagged zones 3–5 days after any irrigation or treatment change.',
];
