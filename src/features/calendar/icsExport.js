export function exportToICS(entry) {
  const date = new Date(entry.date);
  const pad = (n) => String(n).padStart(2, '0');
  const dtStart = `${date.getFullYear()}${pad(date.getMonth()+1)}${pad(date.getDate())}090000`;
  const dtEnd   = `${date.getFullYear()}${pad(date.getMonth()+1)}${pad(date.getDate())}100000`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Flora//Calendar//RU',
    'BEGIN:VEVENT',
    `UID:${entry.id}@flora.ru`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:.]/g,'').slice(0,15)}Z`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${entry.title}`,
    `DESCRIPTION:${entry.occasion || ''}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${entry.title || 'event'}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}