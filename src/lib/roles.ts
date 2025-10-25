
export const roles = [
  { value: 'consumer', label: 'Consumer' },
  { value: 'farmer_shg', label: 'Farmer/SHG' },
  { value: 'fpo', label: 'FPO' },
  { value: 'processor_startup', label: 'Processor/Startup' },
];

export type UserRole = (typeof roles)[number]['value'] | 'admin';

export const ROLE_LABELS: Record<UserRole, string> = {
    farmer_shg: 'Farmer/SHG',
    fpo: 'FPO',
    processor_startup: 'Processor/Startup',
    consumer: 'Consumer',
    admin: 'Admin',
};
