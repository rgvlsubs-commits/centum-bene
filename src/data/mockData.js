// Mock data for development - will be replaced by Supabase

export const PILLAR_ORDER = ['movement', 'sleep', 'diet', 'supplements', 'alcohol'];

export const CATEGORIES = [
  { id: 'overall', label: 'Overall' },
  { id: 'movement', label: 'Movement' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'diet', label: 'Diet' },
  { id: 'supplements', label: 'Supplements' },
  { id: 'alcohol', label: 'Alcohol' },
];

export const ACTIVITIES = [
  { id: 'walking', name: 'Walking', hasIntensity: true },
  { id: 'rucking', name: 'Rucking', note: 'Weighted walking' },
  { id: 'running', name: 'Running / Jogging', hasIntensity: true },
  { id: 'cycling', name: 'Cycling' },
  { id: 'swimming', name: 'Swimming' },
  { id: 'strength', name: 'Strength Training' },
  { id: 'racquet', name: 'Racquet Sports', note: 'Tennis, pickleball, etc.' },
  { id: 'yoga', name: 'Yoga / Pilates' },
  { id: 'cardio', name: 'Cardio Machine', note: 'Elliptical, rower, stairs, etc.' },
  { id: 'balance', name: 'Balance / Mobility', note: 'Stretching, stability work' },
];

export const DURATIONS = ['15 min', '30 min', '45 min', '60 min', '90+ min'];

export const INTENSITIES = [
  { id: 'easy', label: 'Easy', desc: 'Could hold a conversation' },
  { id: 'moderate', label: 'Moderate', desc: 'Slightly breathless' },
  { id: 'vigorous', label: 'Vigorous', desc: 'Hard to talk', bonus: true },
];

export const STRESS_SUGGESTIONS = [
  { icon: '🚶', title: 'Take a walk outside', desc: '20 minutes in nature reduces cortisol' },
  { icon: '📱', title: 'Put your phone away', desc: 'Screen breaks lower anxiety' },
  { icon: '🧘', title: 'Try 5 minutes of breathing', desc: 'Box breathing activates parasympathetic system' },
  { icon: '👥', title: 'Call a friend', desc: 'Social connection buffers stress response' },
  { icon: '😴', title: 'Prioritize sleep tonight', desc: 'Sleep deprivation amplifies stress' },
];

export const mockRankings = [
  {
    id: 1,
    name: 'Sarah Kim',
    rank: 1,
    weeklyRank: 1,
    previousRank: 2,
    powerScore: 94,
    weeklyScore: 96,
    streak: 12,
    avatar: 'SK',
    pillars: {
      movement: { grade: 'A', score: 98, detail: '5 activities • 180 min' },
      sleep: { grade: 'A', score: 95, detail: '7.2 hrs avg • 10:30pm ±20min' },
      diet: { grade: 'B+', score: 88, detail: 'Veggies 6/7 • Whole foods 5/7' },
      supplements: { grade: 'A+', score: 100, detail: '7/7 days' },
      alcohol: { grade: 'A-', score: 90, detail: '2 drinks this week' },
    },
    weekly: { social: '3-4', nature: '2hr', screen: '2hr', stress: 'low' },
    consistencyBonus: '+5%',
    summary: 'Dominant across all pillars. Elite movement variety is driving the lead.',
  },
  {
    id: 2,
    name: 'Marcus Thompson',
    rank: 2,
    weeklyRank: 2,
    previousRank: 1,
    powerScore: 91,
    weeklyScore: 89,
    streak: 8,
    avatar: 'MT',
    pillars: {
      movement: { grade: 'A+', score: 100, detail: '6 activities • 240 min' },
      sleep: { grade: 'C+', score: 78, detail: '6.8 hrs avg • 11:45pm ±1.5hr' },
      diet: { grade: 'A-', score: 92, detail: 'Veggies 7/7 • Whole foods 6/7' },
      supplements: { grade: 'B', score: 85, detail: '6/7 days' },
      alcohol: { grade: 'A+', score: 100, detail: 'Dry week' },
    },
    weekly: { social: '1-2', nature: '1hr', screen: '4hr', stress: 'moderate' },
    consistencyBonus: '+3%',
    summary: 'Elite movement and perfect alcohol score. Sleep consistency holding him back.',
  },
  {
    id: 3,
    name: 'You',
    rank: 3,
    weeklyRank: 3,
    previousRank: 3,
    powerScore: 87,
    weeklyScore: 87,
    streak: 5,
    isCurrentUser: true,
    avatar: 'ME',
    pillars: {
      movement: { grade: 'B', score: 85, detail: '3 activities • 120 min' },
      sleep: { grade: 'A-', score: 92, detail: '7.5 hrs avg • 10:45pm ±25min' },
      diet: { grade: 'C+', score: 75, detail: 'Veggies 4/7 • Whole foods 3/7' },
      supplements: { grade: 'A+', score: 100, detail: '7/7 days' },
      alcohol: { grade: 'B-', score: 80, detail: '4 drinks this week' },
    },
    weekly: { social: '3-4', nature: '3hr', screen: '3hr', stress: 'low' },
    consistencyBonus: '+2%',
    summary: 'Strong sleep consistency. Diet and alcohol are the opportunities.',
  },
  {
    id: 4,
    name: 'Jamie Lee',
    rank: 4,
    weeklyRank: 4,
    previousRank: 5,
    powerScore: 82,
    weeklyScore: 85,
    streak: 3,
    avatar: 'JL',
    pillars: {
      movement: { grade: 'C+', score: 70, detail: '2 activities • 90 min' },
      sleep: { grade: 'B+', score: 88, detail: '7.0 hrs avg • 11:00pm ±40min' },
      diet: { grade: 'B', score: 82, detail: 'Veggies 5/7 • Whole foods 5/7' },
      supplements: { grade: 'C+', score: 71, detail: '5/7 days' },
      alcohol: { grade: 'A', score: 95, detail: '1 drink this week' },
    },
    weekly: { social: '5+', nature: '2hr', screen: '2hr', stress: 'low' },
    consistencyBonus: '0%',
    summary: 'Trending up. Movement variety is the clear growth area.',
  },
  {
    id: 5,
    name: 'Devon Russell',
    rank: 5,
    weeklyRank: 5,
    previousRank: 4,
    powerScore: 76,
    weeklyScore: 74,
    streak: 0,
    avatar: 'DR',
    pillars: {
      movement: { grade: 'A-', score: 92, detail: '4 activities • 200 min' },
      sleep: { grade: 'D+', score: 65, detail: '5.8 hrs avg • 12:30am ±2hr' },
      diet: { grade: 'D+', score: 68, detail: 'Veggies 3/7 • Whole foods 2/7' },
      supplements: { grade: 'F', score: 57, detail: '4/7 days' },
      alcohol: { grade: 'C', score: 70, detail: '6 drinks this week' },
    },
    weekly: { social: '0', nature: '<1hr', screen: '5hr', stress: 'high' },
    consistencyBonus: '-5%',
    summary: 'Strong mover, but sleep and consistency are hurting the overall score.',
  },
];

export const weeklyHistory = [
  { week: 1, date: 'Nov 3', rankings: { 'Sarah Kim': 3, 'Marcus Thompson': 1, 'You': 4, 'Jamie Lee': 5, 'Devon Russell': 2 } },
  { week: 2, date: 'Nov 10', rankings: { 'Sarah Kim': 2, 'Marcus Thompson': 1, 'You': 4, 'Jamie Lee': 5, 'Devon Russell': 3 } },
  { week: 3, date: 'Nov 17', rankings: { 'Sarah Kim': 2, 'Marcus Thompson': 1, 'You': 3, 'Jamie Lee': 5, 'Devon Russell': 4 } },
  { week: 4, date: 'Nov 24', rankings: { 'Sarah Kim': 1, 'Marcus Thompson': 2, 'You': 3, 'Jamie Lee': 5, 'Devon Russell': 4 } },
  { week: 5, date: 'Dec 1', rankings: { 'Sarah Kim': 1, 'Marcus Thompson': 2, 'You': 4, 'Jamie Lee': 5, 'Devon Russell': 3 } },
  { week: 6, date: 'Dec 8', rankings: { 'Sarah Kim': 1, 'Marcus Thompson': 3, 'You': 2, 'Jamie Lee': 5, 'Devon Russell': 4 } },
  { week: 7, date: 'Dec 15', rankings: { 'Sarah Kim': 2, 'Marcus Thompson': 1, 'You': 3, 'Jamie Lee': 4, 'Devon Russell': 5 } },
  { week: 8, date: 'Dec 22', rankings: { 'Sarah Kim': 1, 'Marcus Thompson': 2, 'You': 3, 'Jamie Lee': 4, 'Devon Russell': 5 } },
  { week: 9, date: 'Dec 29', rankings: { 'Sarah Kim': 1, 'Marcus Thompson': 2, 'You': 3, 'Jamie Lee': 5, 'Devon Russell': 4 } },
  { week: 10, date: 'Jan 5', rankings: { 'Sarah Kim': 2, 'Marcus Thompson': 1, 'You': 3, 'Jamie Lee': 4, 'Devon Russell': 5 } },
  { week: 11, date: 'Jan 12', rankings: { 'Sarah Kim': 2, 'Marcus Thompson': 1, 'You': 3, 'Jamie Lee': 5, 'Devon Russell': 4 } },
  { week: 12, date: 'Jan 19', rankings: { 'Sarah Kim': 1, 'Marcus Thompson': 2, 'You': 3, 'Jamie Lee': 4, 'Devon Russell': 5 } },
];

export const myTrendData = {
  weeklyScores: [82, 85, 84, 88, 81, 91, 86, 87, 85, 88, 86, 87],
  movement: {
    weekly: [75, 80, 82, 90, 70, 95, 85, 88, 80, 85, 82, 85],
    activities: { walking: 10, running: 6, strength: 8, cycling: 4, yoga: 3 },
    avgMinutes: 118,
    varietyScore: 3.2,
  },
  sleep: {
    weekly: [88, 90, 85, 92, 88, 94, 90, 91, 92, 93, 91, 92],
    avgHours: 7.4,
    avgBedtime: '10:42pm',
    consistency: '±28min',
    mealTiming: '82%',
  },
  diet: {
    weekly: [70, 72, 75, 80, 68, 85, 78, 80, 75, 82, 78, 75],
    avgVeggies: 1.8,
    avgProcessed: 1.2,
    proteinBreakdown: { fish: 2, legumes: 1, eggs: 2, poultry: 1, red_meat: 1 },
  },
  supplements: {
    weekly: [100, 100, 85, 100, 100, 100, 100, 100, 85, 100, 100, 100],
    adherence: '95%',
  },
  alcohol: {
    weekly: [70, 80, 75, 85, 60, 90, 80, 85, 80, 75, 85, 80],
    avgDrinks: 3.8,
    dryDays: 4.2,
  },
  lifestyle: {
    scores: [75, 80, 72, 85, 65, 90, 82, 82, 75, 85, 82, 85],
    social: ['1-2', '3-4', '1-2', '3-4', '1-2', '5+', '3-4', '3-4', '1-2', '3-4', '3-4', '3-4'],
    nature: ['1hr', '2hr', '1hr', '3hr', '<1hr', '3hr', '2hr', '2hr', '1hr', '3hr', '2hr', '3hr'],
    stress: ['moderate', 'low', 'moderate', 'low', 'high', 'low', 'low', 'low', 'moderate', 'low', 'low', 'low'],
  },
};
