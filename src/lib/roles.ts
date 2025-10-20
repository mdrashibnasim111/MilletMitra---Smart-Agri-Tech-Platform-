export const roles = [
  { value: 'farmer_shg', label: 'Farmer/SHG' },
  { value: 'fpo', label: 'FPO' },
  { value: 'processor_startup', label: 'Processor/Startup' },
  { value: 'consumer', label: 'Consumer' },
];

export type UserRole = (typeof roles)[number]['value'];
