export function initWorldClocks() {
  const parisEl = document.getElementById('clock-paris');
  const tokyoEl = document.getElementById('clock-tokyo');
  const nyEl = document.getElementById('clock-ny');

  const parisStatus = document.getElementById('status-paris');
  const tokyoStatus = document.getElementById('status-tokyo');
  const nyStatus = document.getElementById('status-ny');

  const updateTime = () => {
    const now = new Date();

    const getTimeInZone = (timeZone) => {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const parts = formatter.formatToParts(now);
      const h = parseInt(parts.find(p => p.type === 'hour').value, 10);
      const timeStr = formatter.format(now);
      return { timeStr, hour: h };
    };

    const getStatus = (hour) => {
      // Boutiques open between 10:00 and 19:00 local time
      if (hour >= 10 && hour < 19) {
        return { text: 'OPEN BOUTIQUE', open: true };
      } else {
        return { text: 'AFTER HOURS', open: false };
      }
    };

    const paris = getTimeInZone('Europe/Paris');
    const tokyo = getTimeInZone('Asia/Tokyo');
    const ny = getTimeInZone('America/New_York');

    if (parisEl) parisEl.textContent = paris.timeStr;
    if (tokyoEl) tokyoEl.textContent = tokyo.timeStr;
    if (nyEl) nyEl.textContent = ny.timeStr;

    const setStatusUI = (statusEl, statusData) => {
      if (!statusEl) return;
      statusEl.innerHTML = `<span class="clock-status-dot" style="background-color: ${statusData.open ? '#4ed985' : '#e8a06c'}"></span> ${statusData.text}`;
    };

    setStatusUI(parisStatus, getStatus(paris.hour));
    setStatusUI(tokyoStatus, getStatus(tokyo.hour));
    setStatusUI(nyStatus, getStatus(ny.hour));
  };

  updateTime();
  setInterval(updateTime, 1000);
}
