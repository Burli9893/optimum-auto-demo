export interface LiveScheduleStatus {
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
  todayIndex: number; // 0 = Luni ... 6 = Duminica
}

export const WEEKLY_SCHEDULE = [
  { day: 'Luni', hours: '08:30 – 17:30' },
  { day: 'Marți', hours: '08:30 – 17:30' },
  { day: 'Miercuri', hours: '08:30 – 17:30' },
  { day: 'Joi', hours: '08:30 – 17:30' },
  { day: 'Vineri', hours: '08:30 – 17:30' },
  { day: 'Sâmbătă', hours: 'Închis' },
  { day: 'Duminică', hours: 'Închis' },
];

export function getLiveScheduleStatus(now = new Date()): LiveScheduleStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Bucharest',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const map: Record<string, number> = {
      Mon: 0,
      Tue: 1,
      Wed: 2,
      Thu: 3,
      Fri: 4,
      Sat: 5,
      Sun: 6,
    };
    const todayIndex = map[weekdayStr] ?? 0;
    const totalMinutes = hour * 60 + minute;

    const openMins = 8 * 60 + 30;
    const closeMins = 17 * 60 + 30;

    if (todayIndex <= 4 && totalMinutes >= openMins && totalMinutes < closeMins) {
      return {
        isOpen: true,
        statusLabel: 'Deschis acum',
        detailLabel: 'Luni–Vineri, până la 17:30',
        todayIndex,
      };
    }

    if (todayIndex <= 4 && totalMinutes < openMins) {
      return {
        isOpen: false,
        statusLabel: 'Închis momentan',
        detailLabel: 'Deschide astăzi la 08:30',
        todayIndex,
      };
    }

    return {
      isOpen: false,
      statusLabel: 'Închis momentan',
      detailLabel: 'Luni–Vineri, 08:30 – 17:30',
      todayIndex,
    };
  } catch {
    return {
      isOpen: true,
      statusLabel: 'Deschis L–V 08:30–17:30',
      detailLabel: 'Str. Sfântul Ioan nr. 1A, Iași',
      todayIndex: 0,
    };
  }
}
