// Deterministic Indian number formatters to eliminate SSR / Client hydration mismatch
export function formatIndianNum(num: number): string {
  const n = Math.floor(Math.abs(num));
  const s = n.toString();
  let res = '';
  if (s.length <= 3) {
    res = s;
  } else {
    const lastThree = s.slice(-3);
    const remaining = s.slice(0, -3);
    res = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree;
  }
  return (num < 0 ? '-' : '') + res;
}

export function formatIndianCurrency(num: number, decimals: number = 0): string {
  if (decimals === 0) {
    return '₹' + formatIndianNum(Math.round(num));
  }
  const fixed = num.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  return '₹' + formatIndianNum(Number(intPart)) + '.' + decPart;
}

export interface RiderRecord {
  id: string;
  name: string;
  zone: 'Bandra West' | 'Andheri East' | 'Powai Tech-Hub' | 'South Mumbai';
  trips: number;
  distanceKm: number;
  grossEarnings: number;
  bonusDays: number;
  bonusAmount: number;
  attendanceDays: number;
  totalDays: number;
  deductions: number;
  netPayout: number;
  maxTripsDay: number;
  weekData: Record<string, { trips: number; earnings: number; presentDays: number }>;
}

export const RIDER_DATASET: RiderRecord[] = [
  {
    id: 'RID101',
    name: 'Arjun Sharma',
    zone: 'Bandra West',
    trips: 342,
    distanceKm: 1480.5,
    grossEarnings: 34200,
    bonusDays: 18,
    bonusAmount: 4500,
    attendanceDays: 27,
    totalDays: 30,
    deductions: 320.5,
    netPayout: 38379.5,
    maxTripsDay: 16,
    weekData: {
      'Week 1': { trips: 68, earnings: 6800, presentDays: 5 },
      'Week 2': { trips: 74, earnings: 7400, presentDays: 6 },
      'Week 3': { trips: 62, earnings: 6200, presentDays: 5 },
      'Week 4': { trips: 70, earnings: 7000, presentDays: 5 },
      'Week 5': { trips: 68, earnings: 6800, presentDays: 6 },
    },
  },
  {
    id: 'RID102',
    name: 'Pradeep Shinde',
    zone: 'Andheri East',
    trips: 385,
    distanceKm: 1720.0,
    grossEarnings: 42350,
    bonusDays: 22,
    bonusAmount: 5500,
    attendanceDays: 29,
    totalDays: 30,
    deductions: 180.0,
    netPayout: 47670.0,
    maxTripsDay: 18,
    weekData: {
      'Week 1': { trips: 76, earnings: 8360, presentDays: 6 },
      'Week 2': { trips: 80, earnings: 8800, presentDays: 6 },
      'Week 3': { trips: 72, earnings: 7920, presentDays: 5 },
      'Week 4': { trips: 78, earnings: 8580, presentDays: 6 },
      'Week 5': { trips: 79, earnings: 8690, presentDays: 6 },
    },
  },
  {
    id: 'RID103',
    name: 'Siddharth Rao',
    zone: 'Powai Tech-Hub',
    trips: 310,
    distanceKm: 1395.2,
    grossEarnings: 32550,
    bonusDays: 14,
    bonusAmount: 3500,
    attendanceDays: 25,
    totalDays: 30,
    deductions: 450.0,
    netPayout: 35600.0,
    maxTripsDay: 15,
    weekData: {
      'Week 1': { trips: 60, earnings: 6300, presentDays: 5 },
      'Week 2': { trips: 65, earnings: 6825, presentDays: 5 },
      'Week 3': { trips: 58, earnings: 6090, presentDays: 5 },
      'Week 4': { trips: 63, earnings: 6615, presentDays: 5 },
      'Week 5': { trips: 64, earnings: 6720, presentDays: 5 },
    },
  },
  {
    id: 'RID104',
    name: 'Nikhil Kadam',
    zone: 'South Mumbai',
    trips: 395,
    distanceKm: 1890.0,
    grossEarnings: 45425,
    bonusDays: 24,
    bonusAmount: 6000,
    attendanceDays: 30,
    totalDays: 30,
    deductions: 120.0,
    netPayout: 51305.0,
    maxTripsDay: 19,
    weekData: {
      'Week 1': { trips: 78, earnings: 8970, presentDays: 6 },
      'Week 2': { trips: 82, earnings: 9430, presentDays: 6 },
      'Week 3': { trips: 75, earnings: 8625, presentDays: 6 },
      'Week 4': { trips: 80, earnings: 9200, presentDays: 6 },
      'Week 5': { trips: 80, earnings: 9200, presentDays: 6 },
    },
  },
  {
    id: 'RID105',
    name: 'Vikram Patil',
    zone: 'Bandra West',
    trips: 295,
    distanceKm: 1280.4,
    grossEarnings: 29500,
    bonusDays: 12,
    bonusAmount: 3000,
    attendanceDays: 24,
    totalDays: 30,
    deductions: 280.0,
    netPayout: 32220.0,
    maxTripsDay: 14,
    weekData: {
      'Week 1': { trips: 56, earnings: 5600, presentDays: 5 },
      'Week 2': { trips: 62, earnings: 6200, presentDays: 5 },
      'Week 3': { trips: 55, earnings: 5500, presentDays: 4 },
      'Week 4': { trips: 60, earnings: 6000, presentDays: 5 },
      'Week 5': { trips: 62, earnings: 6200, presentDays: 5 },
    },
  },
  {
    id: 'RID106',
    name: 'Rohan Mane',
    zone: 'Andheri East',
    trips: 360,
    distanceKm: 1620.0,
    grossEarnings: 37800,
    bonusDays: 19,
    bonusAmount: 4750,
    attendanceDays: 28,
    totalDays: 30,
    deductions: 210.0,
    netPayout: 42340.0,
    maxTripsDay: 17,
    weekData: {
      'Week 1': { trips: 70, earnings: 7350, presentDays: 5 },
      'Week 2': { trips: 75, earnings: 7875, presentDays: 6 },
      'Week 3': { trips: 68, earnings: 7140, presentDays: 5 },
      'Week 4': { trips: 73, earnings: 7665, presentDays: 6 },
      'Week 5': { trips: 74, earnings: 7770, presentDays: 6 },
    },
  },
  {
    id: 'RID107',
    name: 'Ganesh Jadhav',
    zone: 'Powai Tech-Hub',
    trips: 328,
    distanceKm: 1476.0,
    grossEarnings: 34440,
    bonusDays: 16,
    bonusAmount: 4000,
    attendanceDays: 26,
    totalDays: 30,
    deductions: 190.0,
    netPayout: 38250.0,
    maxTripsDay: 16,
    weekData: {
      'Week 1': { trips: 64, earnings: 6720, presentDays: 5 },
      'Week 2': { trips: 68, earnings: 7140, presentDays: 5 },
      'Week 3': { trips: 62, earnings: 6510, presentDays: 5 },
      'Week 4': { trips: 66, earnings: 6930, presentDays: 5 },
      'Week 5': { trips: 68, earnings: 7140, presentDays: 6 },
    },
  },
  {
    id: 'RID108',
    name: 'Sachin More',
    zone: 'South Mumbai',
    trips: 370,
    distanceKm: 1775.0,
    grossEarnings: 40700,
    bonusDays: 20,
    bonusAmount: 5000,
    attendanceDays: 28,
    totalDays: 30,
    deductions: 150.0,
    netPayout: 45550.0,
    maxTripsDay: 17,
    weekData: {
      'Week 1': { trips: 72, earnings: 7920, presentDays: 5 },
      'Week 2': { trips: 76, earnings: 8360, presentDays: 6 },
      'Week 3': { trips: 70, earnings: 7700, presentDays: 5 },
      'Week 4': { trips: 75, earnings: 8250, presentDays: 6 },
      'Week 5': { trips: 77, earnings: 8470, presentDays: 6 },
    },
  },
  {
    id: 'RID109',
    name: 'Aditya Deshmukh',
    zone: 'Bandra West',
    trips: 355,
    distanceKm: 1598.0,
    grossEarnings: 37275,
    bonusDays: 19,
    bonusAmount: 4750,
    attendanceDays: 28,
    totalDays: 30,
    deductions: 310.0,
    netPayout: 41715.0,
    maxTripsDay: 16,
    weekData: {
      'Week 1': { trips: 69, earnings: 7245, presentDays: 5 },
      'Week 2': { trips: 74, earnings: 7770, presentDays: 6 },
      'Week 3': { trips: 67, earnings: 7035, presentDays: 5 },
      'Week 4': { trips: 72, earnings: 7560, presentDays: 6 },
      'Week 5': { trips: 73, earnings: 7665, presentDays: 6 },
    },
  },
  {
    id: 'RID110',
    name: 'Rahul Sawant',
    zone: 'Andheri East',
    trips: 315,
    distanceKm: 1417.5,
    grossEarnings: 33075,
    bonusDays: 15,
    bonusAmount: 3750,
    attendanceDays: 25,
    totalDays: 30,
    deductions: 240.0,
    netPayout: 36585.0,
    maxTripsDay: 15,
    weekData: {
      'Week 1': { trips: 62, earnings: 6510, presentDays: 5 },
      'Week 2': { trips: 66, earnings: 6930, presentDays: 5 },
      'Week 3': { trips: 59, earnings: 6195, presentDays: 5 },
      'Week 4': { trips: 63, earnings: 6615, presentDays: 5 },
      'Week 5': { trips: 65, earnings: 6825, presentDays: 5 },
    },
  },
  {
    id: 'RID111',
    name: 'Sameer Shaikh',
    zone: 'Powai Tech-Hub',
    trips: 350,
    distanceKm: 1575.0,
    grossEarnings: 36750,
    bonusDays: 18,
    bonusAmount: 4500,
    attendanceDays: 27,
    totalDays: 30,
    deductions: 170.0,
    netPayout: 41080.0,
    maxTripsDay: 16,
    weekData: {
      'Week 1': { trips: 68, earnings: 7140, presentDays: 5 },
      'Week 2': { trips: 73, earnings: 7665, presentDays: 6 },
      'Week 3': { trips: 66, earnings: 6930, presentDays: 5 },
      'Week 4': { trips: 71, earnings: 7455, presentDays: 5 },
      'Week 5': { trips: 72, earnings: 7560, presentDays: 6 },
    },
  },
  {
    id: 'RID112',
    name: 'Omkar Bhosale',
    zone: 'South Mumbai',
    trips: 335,
    distanceKm: 1507.5,
    grossEarnings: 35175,
    bonusDays: 17,
    bonusAmount: 4250,
    attendanceDays: 26,
    totalDays: 30,
    deductions: 220.0,
    netPayout: 39205.0,
    maxTripsDay: 16,
    weekData: {
      'Week 1': { trips: 65, earnings: 6825, presentDays: 5 },
      'Week 2': { trips: 70, earnings: 7350, presentDays: 5 },
      'Week 3': { trips: 64, earnings: 6720, presentDays: 5 },
      'Week 4': { trips: 67, earnings: 7035, presentDays: 5 },
      'Week 5': { trips: 69, earnings: 7245, presentDays: 6 },
    },
  },
];

export const FORMULA_DOCS = [
  {
    name: 'Rider Name & Zone Lookup',
    syntax: '=XLOOKUP(A2, Raw_Data!A:A, Raw_Data!B:B)',
    type: 'Dynamic Lookup',
    purpose: 'Automatically maps the rider profile from transactional tables without manual re-entry.',
  },
  {
    name: 'Total Completed Trips',
    syntax: '=SUMIF(Raw_Data!A:A, A2, Raw_Data!D:D)',
    type: 'Conditional Sum',
    purpose: 'Aggregates all daily completed trip counts across the entire 5-week logging period.',
  },
  {
    name: 'Gross Trip Earnings',
    syntax: '=SUMPRODUCT((Raw_Data!A$2:A$100=A2)*(Raw_Data!D$2:D$100)*(Raw_Data!F$2:F$100))',
    type: 'Matrix Multiplication',
    purpose: 'Multiplies daily trips by the specific rate per trip and calculates gross pay before deductions.',
  },
  {
    name: 'Performance Bonus Days',
    syntax: '=COUNTIFS(Raw_Data!A:A, A2, Raw_Data!G:G, "Y")',
    type: 'Multi-Condition Count',
    purpose: 'Counts high-productivity shifts where the rider completed threshold trips (11+ trips) to earn the ₹250 incentive.',
  },
  {
    name: 'Attendance Compliance Rate',
    syntax: '=COUNTIFS(Raw_Data!A:A, A2, Raw_Data!I:I, "Present") / COUNTIF(Raw_Data!A:A, A2)',
    type: 'Proportional Ratio',
    purpose: 'Divides days present by total scheduled working days to evaluate fleet reliability.',
  },
  {
    name: 'Net Final Payout',
    syntax: '=Gross_Earnings + Bonus_Payout - Deductions',
    type: 'Disbursement Math',
    purpose: 'Calculates the net disbursement amount payable after accounting for bonuses and deductions.',
  },
];

// Sample Raw Ingestion Data for '1. Raw_Data' sheet tab
export const SAMPLE_RAW_DATA = [
  { date: '2026-05-01', id: 'RID101', name: 'Arjun Sharma', trips: 14, km: 62.4, rate: 100, bonus: 'Y', ded: 0, att: 'Present', zone: 'Bandra West', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID102', name: 'Pradeep Shinde', trips: 16, km: 74.0, rate: 110, bonus: 'Y', ded: 0, att: 'Present', zone: 'Andheri East', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID103', name: 'Siddharth Rao', trips: 12, km: 58.2, rate: 105, bonus: 'Y', ded: 0, att: 'Present', zone: 'Powai Tech-Hub', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID104', name: 'Nikhil Kadam', trips: 18, km: 82.5, rate: 115, bonus: 'Y', ded: 0, att: 'Present', zone: 'South Mumbai', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID105', name: 'Vikram Joshi', trips: 11, km: 52.0, rate: 95, bonus: 'Y', ded: 0, att: 'Present', zone: 'Bandra West', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID106', name: 'Amit Desai', trips: 13, km: 60.1, rate: 100, bonus: 'Y', ded: 0, att: 'Present', zone: 'Andheri East', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID107', name: 'Ganesh Patil', trips: 15, km: 68.3, rate: 105, bonus: 'Y', ded: 0, att: 'Present', zone: 'Powai Tech-Hub', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID108', name: 'Sachin More', trips: 17, km: 78.4, rate: 112, bonus: 'Y', ded: 0, att: 'Present', zone: 'South Mumbai', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID109', name: 'Rohan Sawant', trips: 10, km: 48.0, rate: 98, bonus: 'N', ded: 0, att: 'Present', zone: 'Bandra West', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID110', name: 'Mayur Tawde', trips: 12, km: 55.6, rate: 102, bonus: 'Y', ded: 0, att: 'Present', zone: 'Andheri East', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID111', name: 'Kunal Ghadge', trips: 14, km: 64.2, rate: 108, bonus: 'Y', ded: 0, att: 'Present', zone: 'Powai Tech-Hub', week: 'Week 1' },
  { date: '2026-05-01', id: 'RID112', name: 'Tanmay Salvi', trips: 15, km: 71.0, rate: 110, bonus: 'Y', ded: 0, att: 'Present', zone: 'South Mumbai', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID101', name: 'Arjun Sharma', trips: 15, km: 66.8, rate: 100, bonus: 'Y', ded: 0, att: 'Present', zone: 'Bandra West', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID102', name: 'Pradeep Shinde', trips: 17, km: 76.5, rate: 110, bonus: 'Y', ded: 0, att: 'Present', zone: 'Andheri East', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID103', name: 'Siddharth Rao', trips: 0, km: 0, rate: 0, bonus: 'N', ded: 0, att: 'Absent', zone: 'Powai Tech-Hub', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID104', name: 'Nikhil Kadam', trips: 19, km: 86.0, rate: 115, bonus: 'Y', ded: 0, att: 'Present', zone: 'South Mumbai', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID105', name: 'Vikram Joshi', trips: 12, km: 54.3, rate: 95, bonus: 'Y', ded: 0, att: 'Present', zone: 'Bandra West', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID106', name: 'Amit Desai', trips: 14, km: 62.5, rate: 100, bonus: 'Y', ded: 0, att: 'Present', zone: 'Andheri East', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID107', name: 'Ganesh Patil', trips: 13, km: 59.0, rate: 105, bonus: 'Y', ded: 0, att: 'Present', zone: 'Powai Tech-Hub', week: 'Week 1' },
  { date: '2026-05-02', id: 'RID108', name: 'Sachin More', trips: 18, km: 81.2, rate: 112, bonus: 'Y', ded: 0, att: 'Present', zone: 'South Mumbai', week: 'Week 1' },
  { date: '2026-05-03', id: 'RID101', name: 'Arjun Sharma', trips: 12, km: 54.0, rate: 100, bonus: 'Y', ded: 0, att: 'Present', zone: 'Bandra West', week: 'Week 1' },
  { date: '2026-05-03', id: 'RID102', name: 'Pradeep Shinde', trips: 15, km: 68.0, rate: 110, bonus: 'Y', ded: 0, att: 'Present', zone: 'Andheri East', week: 'Week 1' },
  { date: '2026-05-03', id: 'RID103', name: 'Siddharth Rao', trips: 14, km: 63.5, rate: 105, bonus: 'Y', ded: 0, att: 'Present', zone: 'Powai Tech-Hub', week: 'Week 1' },
  { date: '2026-05-03', id: 'RID104', name: 'Nikhil Kadam', trips: 16, km: 74.0, rate: 115, bonus: 'Y', ded: 0, att: 'Present', zone: 'South Mumbai', week: 'Week 1' },
  { date: '2026-05-03', id: 'RID105', name: 'Vikram Joshi', trips: 0, km: 0, rate: 0, bonus: 'N', ded: 0, att: 'Absent', zone: 'Bandra West', week: 'Week 1' },
];
