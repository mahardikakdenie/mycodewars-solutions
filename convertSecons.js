function formatDuration(seconds) {
  if (seconds === 0) return 'now';

  const units = [
    {name: "year", seconds: 365 * 24 * 60 * 60}, // 365 * 24 * 60 * 60
    { name: 'day',    seconds: 86400 },  // 24 * 60 * 60
    { name: 'hour',   seconds: 3600 },   // 60 * 60
    { name: 'minute', seconds: 60 },
    { name: 'second', seconds: 1 }
  ];

  const parts = [];

  for (const unit of units) {
    if (seconds >= unit.seconds) {
      const count = Math.floor(seconds / unit.seconds);
      const label = count === 1 ? unit.name : unit.name + 's';
      parts.push(`${count} ${label}`);
      seconds %= unit.seconds;
    }
  }

  if (parts.length === 1) {
    return parts[0];
  }

  // Gabung semua kecuali terakhir dengan ', ', lalu tambahkan ' and ' + terakhir
  return parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
}

// Contoh penggunaan:
console.log(formatDuration(0));        // "now"
console.log(formatDuration(1));        // "1 second"
console.log(formatDuration(62));       // "1 minute and 2 seconds"
console.log(formatDuration(3662));     // "1 hour, 1 minute and 2 seconds"
console.log(formatDuration(9767439));  // "113 days, 1 hour, 10 minutes and 39 seconds"
console.log(formatDuration(132030240));  // "113 days, 1 hour, 10 minutes and 39 seconds"
