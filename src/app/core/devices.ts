/** Dispositivos de las sesiones. Ver bitacora-api/docs/decisiones/006-evolucion-de-los-eventos.md. */
export const DEVICES = [
  { id: 'desktop', name: 'Escritorio' },
  { id: 'mobile', name: 'Móvil' },
  { id: 'xr', name: 'Visor XR' },
] as const;

export type Device = (typeof DEVICES)[number]['id'];

export function deviceName(id: string | null | undefined): string {
  return DEVICES.find((device) => device.id === id)?.name ?? 'Sin dato';
}

/** Dispositivo de una sesión. La API ya lo completa en todas; mobile queda como respaldo. */
export function sessionDevice(context: { device?: string | null; mobile?: boolean | null }): string | null {
  if (context.device) return context.device;
  if (typeof context.mobile === 'boolean') return context.mobile ? 'mobile' : 'desktop';
  return null;
}
