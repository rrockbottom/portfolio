export const serviceOptions = [
  'E-commerce Website',
  'Business Website',
  'Personal Portfolio',
  'Landing Page',
  'Website Redesign',
  'Website Maintenance',
  'Other',
] as const

export const budgetOptions = [
  'Below ₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹20,000',
  '₹20,000–₹50,000',
  'Above ₹50,000',
] as const

export type ServiceOption = (typeof serviceOptions)[number]
export type BudgetOption = (typeof budgetOptions)[number]
