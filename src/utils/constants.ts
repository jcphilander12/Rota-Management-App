// System-wide constants and types

// Standard Session Types / Teams
export const SESSION_TYPES = ['GP', 'IDTS', 'Remote NR', 'On-Call', 'Onsite NR'] as const;
export type SessionType = typeof SESSION_TYPES[number];

// Session Type Colors
export const SESSION_COLORS: Record<SessionType, {
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}> = {
  'GP': {
    color: '#9C27B0',
    bgColor: 'bg-purple-600',
    borderColor: 'border-purple-600',
    textColor: 'text-purple-700'
  },
  'IDTS': {
    color: '#E91E63',
    bgColor: 'bg-pink-600',
    borderColor: 'border-pink-600',
    textColor: 'text-pink-700'
  },
  'Remote NR': {
    color: '#9E9E9E',
    bgColor: 'bg-gray-500',
    borderColor: 'border-gray-500',
    textColor: 'text-gray-700'
  },
  'On-Call': {
    color: '#FF9800',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-500',
    textColor: 'text-orange-700'
  },
  'Onsite NR': {
    color: '#00BCD4',
    bgColor: 'bg-cyan-500',
    borderColor: 'border-cyan-500',
    textColor: 'text-cyan-700'
  }
};

// Get badge color for session type
export function getSessionTypeBadgeColor(sessionType: SessionType): string {
  const colors: Record<SessionType, string> = {
    'GP': 'bg-purple-100 text-purple-800',
    'IDTS': 'bg-pink-100 text-pink-800',
    'Remote NR': 'bg-gray-100 text-gray-800',
    'On-Call': 'bg-orange-100 text-orange-800',
    'Onsite NR': 'bg-cyan-100 text-cyan-800'
  };
  return colors[sessionType] || 'bg-gray-100 text-gray-800';
}

// Role types
export const ROLE_TYPES = ['GP', 'ANP', 'Admin', 'Manager'] as const;
export type RoleType = typeof ROLE_TYPES[number];

// Status types
export const STATUS_TYPES = ['Active', 'Inactive', 'On Leave'] as const;
export type StatusType = typeof STATUS_TYPES[number];
