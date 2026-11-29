import { deviceName, sessionDevice } from './devices';

describe('devices', () => {
  it('nombra los dispositivos', () => {
    expect(deviceName('desktop')).toBe('Escritorio');
    expect(deviceName('mobile')).toBe('Móvil');
    expect(deviceName('xr')).toBe('Visor XR');
    expect(deviceName('tv')).toBe('Sin dato');
    expect(deviceName(null)).toBe('Sin dato');
  });

  it('usa device y, si falta, mobile', () => {
    expect(sessionDevice({ device: 'xr', mobile: false })).toBe('xr');
    expect(sessionDevice({ mobile: true })).toBe('mobile');
    expect(sessionDevice({ mobile: false })).toBe('desktop');
    expect(sessionDevice({})).toBeNull();
  });
});
