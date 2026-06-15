// ── Кастомный модуль: логгер ──────────────────────────────

const COLORS = {
  reset:  '\x1b[0m',
  green:  '\x1b[32m',
  yellow: '\x1b[33m',
  red:    '\x1b[31m',
  cyan:   '\x1b[36m',
};

function getTime() {
  return new Date().toLocaleTimeString('en-US', { hour12: false });
}

function info(message) {
  console.log(`${COLORS.cyan}[${getTime()}] INFO:${COLORS.reset}  ${message}`);
}
function warn(message) {
  console.log(`${COLORS.yellow}[${getTime()}] WARN:${COLORS.reset}  ${message}`);
}
function error(message) {
  console.log(`${COLORS.red}[${getTime()}] ERROR:${COLORS.reset} ${message}`);
}
function success(message) {
  console.log(`${COLORS.green}[${getTime()}] OK:${COLORS.reset}    ${message}`);
}

module.exports = { info, warn, error, success };
