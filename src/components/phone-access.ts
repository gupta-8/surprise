export function isPhoneDevice(userAgent: string, width: number, height: number, touchPoints: number) {
  const phoneAgent = /iPhone|iPod|Android.*Mobile|Windows Phone/i.test(userAgent);
  const tabletAgent = /iPad|Tablet/i.test(userAgent);
  return phoneAgent && !tabletAgent && touchPoints > 0 && Math.min(width, height) < 600;
}
