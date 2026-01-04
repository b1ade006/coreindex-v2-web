export interface Industry {
  id: string
  name: string
  icon: any
  count: number
  description?: string
}

export interface UseCase {
  id: string
  name: string
  icon: any
  description?: string
  subServices?: string[]
}

export interface FocusArea {
  label: string
  percentage: number
}

export interface Provider {
  id: string
  name: string
  tagline: string
  logo: string
  website: string
  founded: string
  rating: number
  reviewsCount: number
  minProjectSize: string
  hourlyRate: string
  employees: string
  location: string
  description: string
  fullDescription: string
  industries: string[]
  useCases: string[]
  verified: boolean
  serviceFocus: FocusArea[]
  industryFocus: FocusArea[]
  screenshot?: string
}

export interface Review {
  id: string
  companyName: string
  author: string
  role: string
  rating: number
  comment: string
  date: string
  providerId: string
}

export interface Customer {
  id: string
  name: string
  company: string
  role: string
  karma: number
  status: string
  joined: string
  email: string
  location?: string
  bio?: string
}

export interface Inquiry {
  id: string
  providerId: string
  providerName: string
  providerLogo: string
  project: string
  date: string
  status: string
  budget: string
  brief: string
  timeline: string
}
