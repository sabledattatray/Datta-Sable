/** Fixed public choices only. No private records or external AI service are needed. */
export const planningGoals = {
  reporting: { label: 'Clearer reports and dashboards', project: 'Power BI', service: 'dashboards', caseStudy: 'excel-dashboard-generator', next: 'Agree the audience, metric definitions and source-to-report reconciliation before choosing visuals.', checklist: ['One anonymised sample report', 'Definitions for three important KPIs', 'Refresh frequency and intended users'] },
  platform: { label: 'A connected data platform', project: 'Microsoft Fabric', service: 'fabric-architecture', caseStudy: 'fabric-master', next: 'Inventory sources, access rules, volumes and refresh needs before sizing a platform.', checklist: ['Source systems and available exports or APIs', 'Data volumes and freshness requirements', 'Current licences and access constraints'] },
  automation: { label: 'Less repetitive manual work', project: 'AI & Automation', service: 'automation', caseStudy: 'enterprise-n8n-intelligence-automation', next: 'Map one repeatable task, its exceptions and the person who reviews the result.', checklist: ['Steps in the current workflow', 'Weekly effort and exception examples', 'Approval and recovery requirements'] },
  application: { label: 'A website or business application', project: 'Custom Business Application', service: 'web-solutions', caseStudy: 'quick-world-logistics', next: 'Define the main user journey and one useful first release before expanding scope.', checklist: ['Who will use the application', 'The task they need to complete', 'Required integrations and content ownership'] },
} as const;
export type PlanningGoal = keyof typeof planningGoals;
export const systemChoices = ['Spreadsheets', 'Business applications', 'Databases / APIs', 'Starting fresh'] as const;
export const timelineChoices = ['Exploring options', 'Within 1–3 months', 'Within 3–6 months'] as const;
export const budgetChoices = ['Not sure yet', 'Under ₹50,000', '₹50,000–₹2 lakh', 'Over ₹2 lakh'] as const;
export function isPlanningGoal(value: string): value is PlanningGoal { return Object.hasOwn(planningGoals, value); }
export function planningBrief(goal: PlanningGoal, system: string, timeline: string, budget: string) {
  const item = planningGoals[goal];
  return `PROJECT DISCOVERY BRIEF\n\nGoal: ${item.label}\nCurrent systems: ${system}\nTimeline: ${timeline}\nBudget range: ${budget}\n\nSuggested starting point\n${item.next}\n\nPrepare for discovery\n${item.checklist.map(text => `- ${text}`).join('\n')}\n\nSuccess measure: [Add an observable result and current baseline]\nConstraints: [Add security, access, licensing or integration needs]\n\nIllustrative guidance, not a quotation or technical assessment. Scope, costs and suitability require review. Do not include confidential customer records.\nhttps://dattasable.com/project-planner\n`;
}
export function plannerContactUrl(goal: PlanningGoal, system: string, timeline: string, budget: string) {
  return `/contact?${new URLSearchParams({ goal, system, timeline, budget, source: 'project-planner' })}`;
}

export type RoiInputs = { teamSize: number; annualSalary: number; hoursPerWeek: number; reduction: number; implementation: number; annualRunning: number };
export function calculateRoi(input: RoiInputs) {
  if (Object.values(input).some(value => !Number.isFinite(value) || value < 0) || !Number.isInteger(input.teamSize) || input.teamSize < 1 || input.teamSize > 10000 || input.hoursPerWeek > 40 || input.reduction > 100 || input.annualSalary > 100000000 || input.implementation > 100000000 || input.annualRunning > 100000000) return null;
  const annualHours = input.teamSize * input.hoursPerWeek * 52;
  const hoursReclaimed = annualHours * input.reduction / 100;
  const capacityValue = hoursReclaimed * input.annualSalary / 2080;
  const annualNet = capacityValue - input.annualRunning;
  const firstYearNet = annualNet - input.implementation;
  const totalCost = input.implementation + input.annualRunning;
  return { annualHours, hoursReclaimed, capacityValue, annualNet, firstYearNet, roi: totalCost > 0 ? firstYearNet / totalCost * 100 : null, paybackMonths: input.implementation > 0 && annualNet > 0 ? input.implementation / annualNet * 12 : null };
}
