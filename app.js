let reminderInterval;

function parseTime(input) {
  const regex = /every\s+(\d+)\s*(minutes?|hours?)/i;
  const match = input.match(regex);

  if (!match) return null;

  const value = parseInt(match[1]);
  const unit = match[2].toLowerCase();

  if (unit.startsWith("hour")) return value * 60 * 60 * 1000;
  if (unit.startsWith("minute")) return value * 60 * 1000;

  return null;
}

function startReminder() {
  const input = document.getElementById("reminderInput").value;
  const status = document.getElementById("status");
  const log = document.getElementById("log");

  const interval = parseTime(input);

  if (!interval) {
    status.innerText = "❌ Invalid format. Try: 'Remind me every 2 hours'";
    return;
  }

  if (reminderInterval) clearInterval(reminderInterval);

  status.innerText = `✅ Reminder set: ${input}`;

  reminderInterval = setInterval(() => {
    alert("💧 Time to drink water!");
    playSound();
    log.innerHTML += `<div>🔔 Reminder triggered at ${new Date().toLocaleTimeString()}</div>`;
  }, interval);
}

function playSound() {
  const audio = new Audio("reminder.mp3");
  audio.play().catch(e => console.log("Sound error:", e));
}
function stopReminder() {
  const status = document.getElementById("status");

  if (reminderInterval) {
    clearInterval(reminderInterval);
    reminderInterval = null;
    status.innerText = "⛔ Reminder stopped.";
  } else {
    status.innerText = "⚠️ No active reminder to stop.";
  }
}

