export interface Tenant {
  value: string;
  id: string;
  name: string;
  flag: string;
  label: string;
}

export const tenants: Tenant[] = [
  { value: 'Lithuania', id: '101', name: 'Lithuania Main', flag: '🇱🇹', label: '🇱🇹 Lithuania' },
  { value: 'Singapore', id: '201', name: 'Singapore Main', flag: '🇸🇬', label: '🇸🇬 Singapore' },
  { value: 'UK', id: '301', name: 'UK Main', flag: '🇬🇧', label: '🇬🇧 UK' },
  { value: 'Poland', id: '401', name: 'Poland Main', flag: '🇵🇱', label: '🇵🇱 Poland' },
  { value: 'Germany', id: '501', name: 'Germany Main', flag: '🇩🇪', label: '🇩🇪 Germany' },
  { value: 'France', id: '601', name: 'France Main', flag: '🇫🇷', label: '🇫🇷 France' },
  { value: 'Spain', id: '701', name: 'Spain Main', flag: '🇪🇸', label: '🇪🇸 Spain' },
  { value: 'Italy', id: '801', name: 'Italy Main', flag: '🇮🇹', label: '🇮🇹 Italy' },
  { value: 'Netherlands', id: '901', name: 'Netherlands Main', flag: '🇳🇱', label: '🇳🇱 Netherlands' },
  { value: 'Sweden', id: '121', name: 'Sweden Main', flag: '🇸🇪', label: '🇸🇪 Sweden' },
  { value: 'Japan', id: '131', name: 'Japan Main', flag: '🇯🇵', label: '🇯🇵 Japan' },
  { value: 'South Korea', id: '141', name: 'South Korea Main', flag: '🇰🇷', label: '🇰🇷 South Korea' },
  { value: 'Australia', id: '151', name: 'Australia Main', flag: '🇦🇺', label: '🇦🇺 Australia' },
  { value: 'USA', id: '161', name: 'USA Main', flag: '🇺🇸', label: '🇺🇸 USA' },
  { value: 'Canada', id: '171', name: 'Canada Main', flag: '🇨🇦', label: '🇨🇦 Canada' },
];

export function filterTenantsByQuery(opts: Tenant[], query: string): Tenant[] {
  const q = query.toLowerCase();
  if (!q) return opts;
  return opts.filter(
    (o) => o.id.includes(q) || o.name.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
  );
}
