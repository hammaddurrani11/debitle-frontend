export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  SUPERVISOR: 'supervisor',
  DATA_ENTRY: 'data_entry',
  CLIENT: 'client',
} as const

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

export const ROLE_LABELS: Record<UserRole, string> = {
  [USER_ROLES.SUPER_ADMIN]: 'Super Admin',
  [USER_ROLES.SUPERVISOR]: 'Supervisor',
  [USER_ROLES.DATA_ENTRY]: 'Data Entry',
  [USER_ROLES.CLIENT]: 'Client',
}
