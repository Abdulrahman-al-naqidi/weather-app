export function getWeatherIcon(code) {
  if (code === 0) return { emoji: '☀️', text: 'صافي' }
  if (code >= 1 && code <= 3) return { emoji: '⛅', text: 'غيوم جزئية' }
  if (code === 45 || code === 48) return { emoji: '🌫️', text: 'شبورة' }
  if (code >= 51 && code <= 67) return { emoji: '🌧️', text: 'مطر' }
  if (code >= 71 && code <= 77) return { emoji: '❄️', text: 'تلج' }
  if (code >= 80 && code <= 82) return { emoji: '🌦️', text: 'زخات مطر' }
  if (code >= 95 && code <= 99) return { emoji: '⛈️', text: 'عواصف رعدية' }
  return { emoji: '🌡️', text: 'غير معروف' }
}
