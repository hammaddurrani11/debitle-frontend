import type { UserRole } from './roles'

export interface ClientRegisterPayload {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  role: Extract<UserRole, 'client'>
}

export interface LoginPayload {
  email: string
  password: string
}

export interface ForgotPasswordPayload {
  email: string
}
