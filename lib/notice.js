/** notice: 보안 공지 (이전에는 create/dev 실행 때마다 출력되었음 → 명령으로 분리) */
module.exports = function notice() {
  console.log(`
==============================
🔐 SECURITY NOTICE
==============================
📦 Package: axios
⚠️  Affected: <= 1.14.0
🔥 Severity: CRITICAL
📖 See README for full details
⚡ Action Required:
- Update immediately
- Check your dependencies
==============================`);
  return 0;
};
