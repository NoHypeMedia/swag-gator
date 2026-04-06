// Shared domain types used by both client and server

export type UserRole = 'business' | 'staff' | 'superadmin'

export type ContentStatus = 'pending' | 'approved' | 'rejected'

export type BusinessStatus = 'pending' | 'active' | 'suspended'

export type AdSlotStatus = 'active' | 'inactive' | 'expired'

export type StaffPublicationRole = 'editor' | 'viewer'

export interface AuthUser {
  id: number
  email: string
  role: UserRole
}

export interface Market {
  id: number
  name: string
  state: string
  town: string
  slug: string
  isActive: boolean
  createdAt: Date
}

export interface Event {
  id: number
  marketId: number
  title: string
  description: string | null
  startDate: Date
  endDate: Date | null
  location: string | null
  organizerName: string | null
  organizerEmail: string | null
  status: ContentStatus
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Spotlight {
  id: number
  marketId: number
  businessId: number | null
  title: string
  body: string
  imageUrl: string | null
  ctaText: string | null
  ctaUrl: string | null
  status: ContentStatus
  publishAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface LtnBusiness {
  id: number
  userId: number
  marketId: number
  name: string
  description: string | null
  website: string | null
  phone: string | null
  address: string | null
  category: string | null
  logoUrl: string | null
  status: BusinessStatus
  createdAt: Date
  updatedAt: Date
}
