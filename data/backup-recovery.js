// Auto-generated from backup-recovery.json
window.backup_recovery = [
  {
    "title": "ERROR: permission denied for database",
    "description": "The pg_dump utility cannot create a backup due to insufficient privileges on the target database, preventing the backup operation from completing.",
    "common_causes": "User lacks CONNECT privilege on database, missing SELECT privileges on tables, pg_hba.conf restricting backup user access, role not granted necessary backup permissions.",
    "resolution": "- Grant database connection: `GRANT CONNECT ON DATABASE dbname TO backup_user;`.\\n- Grant table access: `GRANT SELECT ON ALL TABLES IN SCHEMA public TO backup_user;`.\\n- Check pg_hba.conf for backup user authentication rules.\\n- Use superuser account for full database backups.\\n- Verify role membership: `SELECT * FROM pg_roles WHERE rolname = 'backup_user';`."
  },
  {
    "title": "ERROR: Backup corruption detected during restore 1",
    "description": "Backup file integrity check failed during restoration process (Variation 1)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 1",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 1)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 2",
    "description": "Backup file integrity check failed during restoration process (Variation 2)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 2",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 2)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 3",
    "description": "Backup file integrity check failed during restoration process (Variation 3)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 3",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 3)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 4",
    "description": "Backup file integrity check failed during restoration process (Variation 4)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 4",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 4)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 5",
    "description": "Backup file integrity check failed during restoration process (Variation 5)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 5",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 5)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 6",
    "description": "Backup file integrity check failed during restoration process (Variation 6)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 6",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 6)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 7",
    "description": "Backup file integrity check failed during restoration process (Variation 7)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 7",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 7)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 8",
    "description": "Backup file integrity check failed during restoration process (Variation 8)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 8",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 8)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 9",
    "description": "Backup file integrity check failed during restoration process (Variation 9)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 9",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 9)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 10",
    "description": "Backup file integrity check failed during restoration process (Variation 10)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 10",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 10)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 11",
    "description": "Backup file integrity check failed during restoration process (Variation 11)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 11",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 11)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 12",
    "description": "Backup file integrity check failed during restoration process (Variation 12)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 12",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 12)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 13",
    "description": "Backup file integrity check failed during restoration process (Variation 13)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 13",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 13)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 14",
    "description": "Backup file integrity check failed during restoration process (Variation 14)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 14",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 14)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 15",
    "description": "Backup file integrity check failed during restoration process (Variation 15)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 15",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 15)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 16",
    "description": "Backup file integrity check failed during restoration process (Variation 16)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 16",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 16)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 17",
    "description": "Backup file integrity check failed during restoration process (Variation 17)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 17",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 17)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 18",
    "description": "Backup file integrity check failed during restoration process (Variation 18)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 18",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 18)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 19",
    "description": "Backup file integrity check failed during restoration process (Variation 19)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 19",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 19)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 20",
    "description": "Backup file integrity check failed during restoration process (Variation 20)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 20",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 20)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 21",
    "description": "Backup file integrity check failed during restoration process (Variation 21)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 21",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 21)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 22",
    "description": "Backup file integrity check failed during restoration process (Variation 22)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 22",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 22)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 23",
    "description": "Backup file integrity check failed during restoration process (Variation 23)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 23",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 23)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 24",
    "description": "Backup file integrity check failed during restoration process (Variation 24)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 24",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 24)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 25",
    "description": "Backup file integrity check failed during restoration process (Variation 25)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 25",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 25)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 26",
    "description": "Backup file integrity check failed during restoration process (Variation 26)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 26",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 26)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 27",
    "description": "Backup file integrity check failed during restoration process (Variation 27)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 27",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 27)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 28",
    "description": "Backup file integrity check failed during restoration process (Variation 28)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 28",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 28)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 29",
    "description": "Backup file integrity check failed during restoration process (Variation 29)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 29",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 29)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 30",
    "description": "Backup file integrity check failed during restoration process (Variation 30)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 30",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 30)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 31",
    "description": "Backup file integrity check failed during restoration process (Variation 31)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 31",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 31)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 32",
    "description": "Backup file integrity check failed during restoration process (Variation 32)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 32",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 32)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 33",
    "description": "Backup file integrity check failed during restoration process (Variation 33)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 33",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 33)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 34",
    "description": "Backup file integrity check failed during restoration process (Variation 34)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 34",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 34)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 35",
    "description": "Backup file integrity check failed during restoration process (Variation 35)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 35",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 35)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 36",
    "description": "Backup file integrity check failed during restoration process (Variation 36)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 36",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 36)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 37",
    "description": "Backup file integrity check failed during restoration process (Variation 37)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 37",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 37)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 38",
    "description": "Backup file integrity check failed during restoration process (Variation 38)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 38",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 38)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 39",
    "description": "Backup file integrity check failed during restoration process (Variation 39)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 39",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 39)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 40",
    "description": "Backup file integrity check failed during restoration process (Variation 40)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 40",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 40)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 41",
    "description": "Backup file integrity check failed during restoration process (Variation 41)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 41",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 41)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 42",
    "description": "Backup file integrity check failed during restoration process (Variation 42)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 42",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 42)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 43",
    "description": "Backup file integrity check failed during restoration process (Variation 43)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 43",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 43)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 44",
    "description": "Backup file integrity check failed during restoration process (Variation 44)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 44",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 44)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 45",
    "description": "Backup file integrity check failed during restoration process (Variation 45)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 45",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 45)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 46",
    "description": "Backup file integrity check failed during restoration process (Variation 46)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 46",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 46)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 47",
    "description": "Backup file integrity check failed during restoration process (Variation 47)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 47",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 47)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 48",
    "description": "Backup file integrity check failed during restoration process (Variation 48)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 48",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 48)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 49",
    "description": "Backup file integrity check failed during restoration process (Variation 49)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 49",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 49)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 50",
    "description": "Backup file integrity check failed during restoration process (Variation 50)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 50",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 50)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 51",
    "description": "Backup file integrity check failed during restoration process (Variation 51)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 51",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 51)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 52",
    "description": "Backup file integrity check failed during restoration process (Variation 52)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 52",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 52)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 53",
    "description": "Backup file integrity check failed during restoration process (Variation 53)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 53",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 53)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 54",
    "description": "Backup file integrity check failed during restoration process (Variation 54)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 54",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 54)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 55",
    "description": "Backup file integrity check failed during restoration process (Variation 55)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 55",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 55)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 56",
    "description": "Backup file integrity check failed during restoration process (Variation 56)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 56",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 56)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 57",
    "description": "Backup file integrity check failed during restoration process (Variation 57)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 57",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 57)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 58",
    "description": "Backup file integrity check failed during restoration process (Variation 58)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 58",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 58)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 59",
    "description": "Backup file integrity check failed during restoration process (Variation 59)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 59",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 59)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 60",
    "description": "Backup file integrity check failed during restoration process (Variation 60)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 60",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 60)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 61",
    "description": "Backup file integrity check failed during restoration process (Variation 61)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 61",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 61)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 62",
    "description": "Backup file integrity check failed during restoration process (Variation 62)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 62",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 62)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 63",
    "description": "Backup file integrity check failed during restoration process (Variation 63)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 63",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 63)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 64",
    "description": "Backup file integrity check failed during restoration process (Variation 64)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 64",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 64)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 65",
    "description": "Backup file integrity check failed during restoration process (Variation 65)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 65",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 65)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 66",
    "description": "Backup file integrity check failed during restoration process (Variation 66)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 66",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 66)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 67",
    "description": "Backup file integrity check failed during restoration process (Variation 67)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 67",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 67)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 68",
    "description": "Backup file integrity check failed during restoration process (Variation 68)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 68",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 68)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 69",
    "description": "Backup file integrity check failed during restoration process (Variation 69)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 69",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 69)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 70",
    "description": "Backup file integrity check failed during restoration process (Variation 70)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 70",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 70)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 71",
    "description": "Backup file integrity check failed during restoration process (Variation 71)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 71",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 71)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 72",
    "description": "Backup file integrity check failed during restoration process (Variation 72)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 72",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 72)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 73",
    "description": "Backup file integrity check failed during restoration process (Variation 73)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 73",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 73)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 74",
    "description": "Backup file integrity check failed during restoration process (Variation 74)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 74",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 74)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 75",
    "description": "Backup file integrity check failed during restoration process (Variation 75)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 75",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 75)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 76",
    "description": "Backup file integrity check failed during restoration process (Variation 76)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 76",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 76)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 77",
    "description": "Backup file integrity check failed during restoration process (Variation 77)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 77",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 77)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 78",
    "description": "Backup file integrity check failed during restoration process (Variation 78)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 78",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 78)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 79",
    "description": "Backup file integrity check failed during restoration process (Variation 79)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 79",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 79)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 80",
    "description": "Backup file integrity check failed during restoration process (Variation 80)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 80",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 80)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 81",
    "description": "Backup file integrity check failed during restoration process (Variation 81)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 81",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 81)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 82",
    "description": "Backup file integrity check failed during restoration process (Variation 82)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 82",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 82)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 83",
    "description": "Backup file integrity check failed during restoration process (Variation 83)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 83",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 83)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 84",
    "description": "Backup file integrity check failed during restoration process (Variation 84)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 84",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 84)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 85",
    "description": "Backup file integrity check failed during restoration process (Variation 85)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 85",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 85)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 86",
    "description": "Backup file integrity check failed during restoration process (Variation 86)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 86",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 86)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 87",
    "description": "Backup file integrity check failed during restoration process (Variation 87)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 87",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 87)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 88",
    "description": "Backup file integrity check failed during restoration process (Variation 88)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 88",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 88)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 89",
    "description": "Backup file integrity check failed during restoration process (Variation 89)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 89",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 89)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 90",
    "description": "Backup file integrity check failed during restoration process (Variation 90)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 90",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 90)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 91",
    "description": "Backup file integrity check failed during restoration process (Variation 91)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 91",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 91)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 92",
    "description": "Backup file integrity check failed during restoration process (Variation 92)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 92",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 92)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 93",
    "description": "Backup file integrity check failed during restoration process (Variation 93)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 93",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 93)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 94",
    "description": "Backup file integrity check failed during restoration process (Variation 94)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 94",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 94)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 95",
    "description": "Backup file integrity check failed during restoration process (Variation 95)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 95",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 95)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 96",
    "description": "Backup file integrity check failed during restoration process (Variation 96)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 96",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 96)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 97",
    "description": "Backup file integrity check failed during restoration process (Variation 97)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 97",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 97)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 98",
    "description": "Backup file integrity check failed during restoration process (Variation 98)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 98",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 98)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 99",
    "description": "Backup file integrity check failed during restoration process (Variation 99)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "WARNING: WAL archive lag detected 99",
    "description": "Write-Ahead Log archiving is falling behind potentially causing data loss risk (Variation 99)",
    "common_causes": "Slow archive destination, network issues, high WAL generation rate, archive command failures",
    "resolution": "Optimize archive destination, improve network connectivity, tune WAL settings, fix archive commands"
  },
  {
    "title": "ERROR: Backup corruption detected during restore 100",
    "description": "Backup file integrity check failed during restoration process (Variation 100)",
    "common_causes": "Storage corruption, incomplete backup, network transfer errors, hardware failures",
    "resolution": "Verify backup integrity, use checksums, implement redundant backups, test restore procedures regularly"
  },
  {
    "title": "ERROR: pg_dump connection timeout",
    "description": "Database connection timeout during backup operation preventing completion",
    "common_causes": "Network latency, database overload, connection pool exhaustion, firewall blocking",
    "resolution": "Increase connection timeout, optimize network, check firewall rules, monitor database load"
  },
  {
    "title": "ERROR: insufficient disk space for backup",
    "description": "Backup operation failed due to insufficient storage space on target location",
    "common_causes": "Full disk, large database size, concurrent backups, temporary file accumulation",
    "resolution": "Free disk space, use compression, implement backup rotation, monitor storage usage"
  },
  {
    "title": "ERROR: pg_restore version mismatch",
    "description": "Restore operation failed due to version incompatibility between backup and restore tools",
    "common_causes": "Different PostgreSQL versions, outdated tools, mixed environment setup",
    "resolution": "Use matching versions, upgrade tools, check compatibility matrix, use pg_upgrade"
  },
  {
    "title": "ERROR: WAL segment not found",
    "description": "Required WAL segment missing during point-in-time recovery operation",
    "common_causes": "WAL archiving gaps, premature WAL cleanup, storage failures, incorrect archive path",
    "resolution": "Check WAL archive integrity, verify archive_command, restore missing segments, review retention policy"
  },
  {
    "title": "ERROR: backup file corrupted",
    "description": "Backup file integrity check failed showing data corruption",
    "common_causes": "Storage hardware failure, network transfer errors, incomplete backup, filesystem issues",
    "resolution": "Verify storage health, use checksums, implement redundant backups, test restore procedures"
  },
  {
    "title": "ERROR: tablespace path not found",
    "description": "Restore failed because tablespace directory path does not exist",
    "common_causes": "Missing directories, incorrect permissions, different server layout, path changes",
    "resolution": "Create tablespace directories, set proper permissions, map tablespace paths, verify server layout"
  },
  {
    "title": "ERROR: role does not exist during restore",
    "description": "Restore operation failed because required database role is missing",
    "common_causes": "Missing role creation, different server setup, incomplete backup, role dependency",
    "resolution": "Create missing roles, backup roles separately, use --no-owner option, check role dependencies"
  },
  {
    "title": "ERROR: archive command failed",
    "description": "WAL archiving command execution failed preventing log shipping",
    "common_causes": "Script errors, permission issues, network problems, storage full, command syntax",
    "resolution": "Debug archive script, check permissions, verify network connectivity, monitor storage, fix command syntax"
  },
  {
    "title": "ERROR: hot standby conflict",
    "description": "Standby server conflicts preventing proper replication and backup consistency",
    "common_causes": "Long-running queries, vacuum conflicts, lock conflicts, configuration mismatch",
    "resolution": "Tune hot_standby_feedback, adjust max_standby_delay, optimize queries, check configuration"
  },
  {
    "title": "ERROR: backup label file missing",
    "description": "Backup label file not found during base backup operation",
    "common_causes": "Interrupted backup, file system issues, permission problems, concurrent operations",
    "resolution": "Restart backup process, check file permissions, verify backup procedure, avoid concurrent operations"
  },
  {
    "title": "ERROR: replication slot does not exist",
    "description": "Required replication slot missing for backup or streaming replication",
    "common_causes": "Slot dropped, name mismatch, server restart, manual deletion, configuration error",
    "resolution": "Create replication slot, verify slot names, check slot persistence, review configuration"
  },
  {
    "title": "ERROR: pg_basebackup authentication failed",
    "description": "Authentication failure during base backup operation",
    "common_causes": "Wrong credentials, pg_hba.conf misconfiguration, role permissions, SSL issues",
    "resolution": "Verify credentials, update pg_hba.conf, grant replication role, check SSL configuration"
  },
  {
    "title": "ERROR: recovery target not found",
    "description": "Specified recovery target timestamp or LSN not found in WAL",
    "common_causes": "Invalid target specification, missing WAL segments, incorrect timezone, target beyond available WAL",
    "resolution": "Verify target specification, check WAL availability, confirm timezone settings, adjust recovery target"
  },
  {
    "title": "ERROR: standby promotion failed",
    "description": "Standby server promotion to primary failed during failover",
    "common_causes": "Recovery conflicts, missing WAL, configuration issues, resource constraints, timing issues",
    "resolution": "Resolve recovery conflicts, ensure WAL availability, check configuration, monitor resources, retry promotion"
  },
  {
    "title": "ERROR: backup compression failed",
    "description": "Backup compression operation failed during pg_dump execution",
    "common_causes": "Insufficient memory, compression tool missing, disk space issues, large objects",
    "resolution": "Increase memory allocation, install compression tools, free disk space, handle large objects separately"
  },
  {
    "title": "ERROR: parallel backup worker failed",
    "description": "One or more parallel backup workers failed during multi-threaded backup",
    "common_causes": "Connection limits, resource constraints, worker crashes, synchronization issues",
    "resolution": "Increase connection limits, allocate more resources, check worker logs, reduce parallelism"
  },
  {
    "title": "ERROR: custom format restore failed",
    "description": "Restore from custom format backup file failed",
    "common_causes": "Corrupted custom file, version mismatch, missing dependencies, format incompatibility",
    "resolution": "Verify file integrity, check version compatibility, install dependencies, use appropriate restore options"
  },
  {
    "title": "ERROR: directory format backup incomplete",
    "description": "Directory format backup operation completed with missing files",
    "common_causes": "Interrupted backup, permission issues, disk space, concurrent modifications",
    "resolution": "Restart backup, check permissions, ensure adequate space, avoid concurrent modifications"
  },
  {
    "title": "ERROR: WAL receiver process died",
    "description": "WAL receiver process terminated unexpectedly during streaming replication",
    "common_causes": "Network disconnection, primary server issues, configuration problems, resource exhaustion",
    "resolution": "Check network connectivity, verify primary server status, review configuration, monitor resources"
  },
  {
    "title": "ERROR: backup manifest validation failed",
    "description": "Backup manifest file validation failed showing inconsistencies",
    "common_causes": "File corruption, incomplete backup, manifest generation error, storage issues",
    "resolution": "Regenerate backup, verify storage integrity, check backup process, validate manifest manually"
  },
  {
    "title": "ERROR: streaming replication lag exceeded",
    "description": "Streaming replication lag exceeded configured threshold",
    "common_causes": "Network bandwidth, high write load, standby performance, configuration limits",
    "resolution": "Increase bandwidth, optimize standby performance, tune replication settings, monitor write load"
  },
  {
    "title": "ERROR: pg_dump schema only failed",
    "description": "Schema-only backup operation failed to complete",
    "common_causes": "Complex dependencies, circular references, permission issues, large schema",
    "resolution": "Resolve dependencies, handle circular references, check permissions, break down large schemas"
  },
  {
    "title": "ERROR: point in time recovery failed",
    "description": "Point-in-time recovery operation failed at specified target",
    "common_causes": "Invalid recovery target, missing WAL segments, configuration errors, timeline issues",
    "resolution": "Verify recovery target, ensure WAL availability, check configuration, handle timeline switches"
  },
  {
    "title": "ERROR: backup encryption failed",
    "description": "Backup encryption process failed during secure backup operation",
    "common_causes": "Missing encryption keys, tool configuration, insufficient resources, key management issues",
    "resolution": "Verify encryption keys, configure tools properly, allocate resources, implement key management"
  },
  {
    "title": "ERROR: restore data only failed",
    "description": "Data-only restore operation failed to complete successfully",
    "common_causes": "Schema mismatch, constraint violations, data type issues, foreign key conflicts",
    "resolution": "Verify schema compatibility, handle constraints, check data types, resolve foreign key issues"
  },
  {
    "title": "ERROR: backup scheduling conflict",
    "description": "Backup scheduling conflict with concurrent database operations",
    "common_causes": "Overlapping maintenance, resource contention, lock conflicts, timing issues",
    "resolution": "Adjust backup schedule, coordinate maintenance windows, resolve lock conflicts, optimize timing"
  },
  {
    "title": "ERROR: WAL archive cleanup failed",
    "description": "WAL archive cleanup operation failed to remove old segments",
    "common_causes": "Permission issues, script errors, storage problems, retention policy conflicts",
    "resolution": "Check permissions, debug cleanup scripts, verify storage access, review retention policies"
  },
  {
    "title": "ERROR: backup verification failed",
    "description": "Backup verification process detected inconsistencies or errors",
    "common_causes": "Data corruption, incomplete backup, verification tool issues, storage problems",
    "resolution": "Regenerate backup, check storage integrity, update verification tools, implement checksums"
  },
  {
    "title": "ERROR: standby server out of sync",
    "description": "Standby server fell out of sync with primary database",
    "common_causes": "Network interruption, WAL shipping delays, configuration drift, resource constraints",
    "resolution": "Restore network connectivity, optimize WAL shipping, sync configurations, allocate resources"
  },
  {
    "title": "ERROR: backup retention policy violation",
    "description": "Backup retention policy violation detected in backup management",
    "common_causes": "Policy misconfiguration, cleanup failures, storage constraints, manual interventions",
    "resolution": "Review retention policies, fix cleanup processes, address storage issues, document procedures"
  },
  {
    "title": "ERROR: pg_dump large object failed",
    "description": "Large object backup failed during pg_dump operation",
    "common_causes": "Large object corruption, permission issues, storage constraints, memory limitations",
    "resolution": "Check large object integrity, verify permissions, ensure adequate storage, increase memory"
  },
  {
    "title": "ERROR: restore foreign key constraint",
    "description": "Foreign key constraint violation during restore operation",
    "common_causes": "Data inconsistency, restore order issues, missing referenced data, constraint timing",
    "resolution": "Check data consistency, adjust restore order, ensure complete data, defer constraints"
  },
  {
    "title": "ERROR: backup network transfer failed",
    "description": "Network transfer of backup files failed during remote backup",
    "common_causes": "Network instability, bandwidth limitations, authentication issues, firewall blocking",
    "resolution": "Stabilize network connection, increase bandwidth, verify authentication, configure firewall"
  },
  {
    "title": "ERROR: WAL segment size mismatch",
    "description": "WAL segment size mismatch between primary and standby servers",
    "common_causes": "Configuration differences, version mismatch, initialization parameters, server setup",
    "resolution": "Sync configurations, match versions, align initialization parameters, standardize setup"
  },
  {
    "title": "ERROR: backup metadata corruption",
    "description": "Backup metadata file corruption detected during restore preparation",
    "common_causes": "Storage corruption, incomplete backup, metadata generation error, file system issues",
    "resolution": "Regenerate backup, verify storage health, check backup process, repair file system"
  },
  {
    "title": "ERROR: streaming backup interrupted",
    "description": "Streaming backup operation was interrupted before completion",
    "common_causes": "Network disconnection, server shutdown, resource exhaustion, process termination",
    "resolution": "Restore connectivity, ensure server stability, allocate resources, protect backup process"
  },
  {
    "title": "ERROR: restore tablespace mapping failed",
    "description": "Tablespace mapping failed during restore to different server layout",
    "common_causes": "Path differences, permission issues, missing directories, mapping configuration",
    "resolution": "Create target directories, set permissions, configure path mapping, verify server layout"
  },
  {
    "title": "ERROR: backup deduplication failed",
    "description": "Backup deduplication process failed during storage optimization",
    "common_causes": "Deduplication tool issues, storage problems, configuration errors, resource constraints",
    "resolution": "Check deduplication tools, verify storage health, review configuration, allocate resources"
  },
  {
    "title": "ERROR: pg_restore parallel jobs failed",
    "description": "Parallel restore jobs failed during multi-threaded restore operation",
    "common_causes": "Connection limits, resource constraints, job synchronization, dependency conflicts",
    "resolution": "Increase connection limits, allocate resources, optimize job coordination, resolve dependencies"
  },
  {
    "title": "ERROR: backup cloud upload failed",
    "description": "Cloud storage upload of backup files failed",
    "common_causes": "Network connectivity, authentication issues, storage quotas, API limitations",
    "resolution": "Check network connection, verify credentials, increase quotas, handle API limits"
  },
  {
    "title": "ERROR: WAL streaming disconnected",
    "description": "WAL streaming connection disconnected during replication",
    "common_causes": "Network issues, server restart, configuration changes, authentication problems",
    "resolution": "Restore network connectivity, check server status, verify configuration, fix authentication"
  },
  {
    "title": "ERROR: backup incremental failed",
    "description": "Incremental backup operation failed to identify changes",
    "common_causes": "Baseline missing, change tracking issues, configuration problems, storage corruption",
    "resolution": "Establish baseline, fix change tracking, review configuration, verify storage integrity"
  },
  {
    "title": "ERROR: restore sequence reset failed",
    "description": "Sequence value reset failed during restore operation",
    "common_causes": "Sequence corruption, permission issues, dependency problems, restore order",
    "resolution": "Check sequence integrity, verify permissions, resolve dependencies, adjust restore sequence"
  },
  {
    "title": "ERROR: backup monitoring alert",
    "description": "Backup monitoring system triggered critical alert",
    "common_causes": "Backup failures, performance degradation, storage issues, schedule violations",
    "resolution": "Investigate backup status, optimize performance, address storage problems, adjust schedules"
  },
  {
    "title": "ERROR: pg_dump exclude table failed",
    "description": "Table exclusion failed during selective backup operation",
    "common_causes": "Pattern matching errors, table name issues, dependency conflicts, permission problems",
    "resolution": "Fix exclusion patterns, verify table names, resolve dependencies, check permissions"
  },
  {
    "title": "ERROR: restore trigger recreation failed",
    "description": "Trigger recreation failed during database restore",
    "common_causes": "Function dependencies, permission issues, trigger complexity, restore order",
    "resolution": "Resolve function dependencies, verify permissions, simplify triggers, adjust restore order"
  },
  {
    "title": "ERROR: backup differential failed",
    "description": "Differential backup operation failed to complete",
    "common_causes": "Reference backup missing, change detection issues, storage problems, configuration errors",
    "resolution": "Ensure reference backup exists, fix change detection, address storage issues, review configuration"
  },
  {
    "title": "ERROR: WAL archive validation failed",
    "description": "WAL archive validation detected missing or corrupted segments",
    "common_causes": "Archive command failures, storage corruption, network issues, cleanup errors",
    "resolution": "Fix archive commands, verify storage integrity, resolve network problems, review cleanup procedures"
  },
  {
    "title": "ERROR: backup catalog corruption",
    "description": "Backup catalog database corruption detected",
    "common_causes": "Catalog database issues, metadata corruption, storage problems, concurrent access",
    "resolution": "Repair catalog database, restore metadata, fix storage issues, control concurrent access"
  },
  {
    "title": "ERROR: restore view recreation failed",
    "description": "View recreation failed during database restore operation",
    "common_causes": "Dependency issues, underlying table changes, permission problems, complex view definitions",
    "resolution": "Resolve view dependencies, verify table structures, check permissions, simplify view definitions"
  },
  {
    "title": "ERROR: backup tape drive failed",
    "description": "Tape drive backup operation failed with hardware error",
    "common_causes": "Tape drive malfunction, media errors, driver issues, hardware compatibility",
    "resolution": "Check tape drive health, replace media, update drivers, verify hardware compatibility"
  },
  {
    "title": "ERROR: streaming replication timeout",
    "description": "Streaming replication connection timeout exceeded",
    "common_causes": "Network latency, server load, timeout configuration, connection instability",
    "resolution": "Optimize network performance, reduce server load, adjust timeout settings, stabilize connections"
  },
  {
    "title": "ERROR: backup log shipping failed",
    "description": "Log shipping backup operation failed to transfer WAL files",
    "common_causes": "Network connectivity, authentication issues, storage problems, script errors",
    "resolution": "Check network connection, verify authentication, address storage issues, debug scripts"
  },
  {
    "title": "ERROR: restore index rebuild failed",
    "description": "Index rebuild failed during database restore operation",
    "common_causes": "Index corruption, insufficient resources, constraint violations, storage issues",
    "resolution": "Check index integrity, allocate more resources, resolve constraint issues, verify storage"
  },
  {
    "title": "ERROR: backup snapshot failed",
    "description": "Database snapshot backup operation failed",
    "common_causes": "Snapshot tool issues, storage problems, permission errors, resource constraints",
    "resolution": "Check snapshot tools, verify storage health, fix permissions, allocate resources"
  },
  {
    "title": "ERROR: WAL replay lag excessive",
    "description": "WAL replay lag on standby server exceeded acceptable limits",
    "common_causes": "Standby performance, complex transactions, resource constraints, configuration issues",
    "resolution": "Optimize standby performance, simplify transactions, allocate resources, tune configuration"
  },
  {
    "title": "ERROR: backup encryption key missing",
    "description": "Encryption key missing for encrypted backup operation",
    "common_causes": "Key management issues, configuration errors, key rotation problems, access restrictions",
    "resolution": "Implement key management, fix configuration, handle key rotation, manage access properly"
  },
  {
    "title": "ERROR: restore materialized view failed",
    "description": "Materialized view restoration failed during database recovery",
    "common_causes": "View definition issues, dependency problems, data inconsistency, refresh failures",
    "resolution": "Fix view definitions, resolve dependencies, ensure data consistency, handle refresh properly"
  },
  {
    "title": "ERROR: backup storage quota exceeded",
    "description": "Backup storage quota exceeded preventing backup completion",
    "common_causes": "Storage limits, backup accumulation, retention policy issues, quota configuration",
    "resolution": "Increase storage quota, implement backup cleanup, review retention policies, optimize storage usage"
  },
  {
    "title": "ERROR: pg_dump binary format failed",
    "description": "Binary format backup generation failed during pg_dump",
    "common_causes": "Format compatibility, tool version issues, data type problems, encoding issues",
    "resolution": "Check format compatibility, update tools, resolve data type issues, handle encoding properly"
  },
  {
    "title": "ERROR: restore extension failed",
    "description": "Database extension restoration failed during recovery",
    "common_causes": "Extension missing, version mismatch, dependency issues, permission problems",
    "resolution": "Install extensions, match versions, resolve dependencies, verify permissions"
  },
  {
    "title": "ERROR: backup validation checksum failed",
    "description": "Backup validation failed due to checksum mismatch",
    "common_causes": "Data corruption, transfer errors, storage issues, checksum calculation problems",
    "resolution": "Verify data integrity, check transfer process, address storage problems, recalculate checksums"
  },
  {
    "title": "ERROR: WAL sender process crashed",
    "description": "WAL sender process crashed during streaming replication",
    "common_causes": "Process bugs, resource exhaustion, network issues, configuration problems",
    "resolution": "Restart WAL sender, allocate resources, fix network issues, review configuration"
  },
  {
    "title": "ERROR: backup media full",
    "description": "Backup media reached full capacity during backup operation",
    "common_causes": "Insufficient media capacity, backup size growth, retention issues, media management",
    "resolution": "Increase media capacity, manage backup sizes, implement retention policies, optimize media usage"
  },
  {
    "title": "ERROR: restore function recreation failed",
    "description": "Function recreation failed during database restore",
    "common_causes": "Function dependencies, language issues, permission problems, syntax errors",
    "resolution": "Resolve function dependencies, install languages, verify permissions, fix syntax errors"
  },
  {
    "title": "ERROR: backup transaction log full",
    "description": "Transaction log full during backup operation preventing completion",
    "common_causes": "Log space exhaustion, long-running transactions, checkpoint issues, log configuration",
    "resolution": "Increase log space, optimize transactions, tune checkpoints, configure log settings"
  },
  {
    "title": "ERROR: streaming backup network error",
    "description": "Network error during streaming backup operation",
    "common_causes": "Network instability, bandwidth limitations, connection drops, firewall issues",
    "resolution": "Stabilize network, increase bandwidth, maintain connections, configure firewall properly"
  },
  {
    "title": "ERROR: restore aggregate function failed",
    "description": "Aggregate function restoration failed during database recovery",
    "common_causes": "Function complexity, dependency issues, permission problems, version compatibility",
    "resolution": "Simplify functions, resolve dependencies, verify permissions, ensure version compatibility"
  },
  {
    "title": "ERROR: backup compression ratio poor",
    "description": "Backup compression achieved poor compression ratio",
    "common_causes": "Data characteristics, compression algorithm, tool configuration, already compressed data",
    "resolution": "Analyze data patterns, try different algorithms, optimize tool settings, handle pre-compressed data"
  },
  {
    "title": "ERROR: WAL archive space exhausted",
    "description": "WAL archive storage space exhausted preventing archiving",
    "common_causes": "Archive storage full, cleanup failures, retention policy issues, high WAL generation",
    "resolution": "Increase archive storage, fix cleanup processes, review retention policies, optimize WAL generation"
  },
  {
    "title": "ERROR: backup restore test failed",
    "description": "Backup restore test validation failed",
    "common_causes": "Backup corruption, restore procedure issues, environment differences, data validation problems",
    "resolution": "Verify backup integrity, fix restore procedures, align environments, improve data validation"
  },
  {
    "title": "ERROR: pg_dump connection pool exhausted",
    "description": "Connection pool exhausted during pg_dump operation",
    "common_causes": "Connection limits, concurrent operations, pool configuration, resource constraints",
    "resolution": "Increase connection limits, coordinate operations, configure pools properly, allocate resources"
  },
  {
    "title": "ERROR: restore domain recreation failed",
    "description": "Domain type recreation failed during database restore",
    "common_causes": "Domain definition issues, constraint problems, dependency conflicts, permission issues",
    "resolution": "Fix domain definitions, resolve constraints, handle dependencies, verify permissions"
  },
  {
    "title": "ERROR: backup cloud authentication failed",
    "description": "Cloud storage authentication failed during backup upload",
    "common_causes": "Credential expiration, authentication configuration, API changes, permission issues",
    "resolution": "Refresh credentials, update configuration, adapt to API changes, verify permissions"
  },
  {
    "title": "ERROR: streaming replication slot lag",
    "description": "Replication slot lag exceeded configured thresholds",
    "common_causes": "Slow consumer, high write rate, slot configuration, resource constraints",
    "resolution": "Optimize consumer performance, manage write rates, tune slot settings, allocate resources"
  },
  {
    "title": "ERROR: backup file system full",
    "description": "File system full during backup operation",
    "common_causes": "Insufficient disk space, backup size growth, temporary files, concurrent operations",
    "resolution": "Increase disk space, manage backup sizes, clean temporary files, coordinate operations"
  },
  {
    "title": "ERROR: restore cast recreation failed",
    "description": "Type cast recreation failed during database restore",
    "common_causes": "Cast definition issues, type compatibility, dependency problems, version differences",
    "resolution": "Fix cast definitions, ensure type compatibility, resolve dependencies, handle version differences"
  },
  {
    "title": "ERROR: backup performance degraded",
    "description": "Backup performance significantly degraded from baseline",
    "common_causes": "Resource contention, database growth, configuration changes, hardware issues",
    "resolution": "Resolve resource conflicts, optimize for growth, review configuration changes, check hardware"
  },
  {
    "title": "ERROR: WAL timeline switch failed",
    "description": "WAL timeline switch failed during recovery operation",
    "common_causes": "Timeline confusion, recovery target issues, WAL segment problems, configuration errors",
    "resolution": "Clarify timeline history, adjust recovery targets, verify WAL segments, fix configuration"
  },
  {
    "title": "ERROR: backup notification failed",
    "description": "Backup completion notification failed to send",
    "common_causes": "Notification service issues, configuration problems, network connectivity, authentication failures",
    "resolution": "Check notification services, verify configuration, ensure connectivity, fix authentication"
  },
  {
    "title": "ERROR: restore operator recreation failed",
    "description": "Operator recreation failed during database restore",
    "common_causes": "Operator definition issues, function dependencies, permission problems, complexity",
    "resolution": "Fix operator definitions, resolve function dependencies, verify permissions, simplify operators"
  },
  {
    "title": "ERROR: backup cleanup script failed",
    "description": "Backup cleanup script execution failed",
    "common_causes": "Script errors, permission issues, file system problems, configuration mistakes",
    "resolution": "Debug cleanup scripts, fix permissions, address file system issues, correct configuration"
  },
  {
    "title": "ERROR: streaming backup buffer overflow",
    "description": "Buffer overflow during streaming backup operation",
    "common_causes": "Buffer size limits, high data rate, memory constraints, configuration issues",
    "resolution": "Increase buffer sizes, manage data rates, allocate memory, optimize configuration"
  },
  {
    "title": "ERROR: restore collation failed",
    "description": "Collation restoration failed during database recovery",
    "common_causes": "Collation missing, locale differences, version compatibility, system configuration",
    "resolution": "Install collations, align locales, ensure compatibility, configure system properly"
  },
  {
    "title": "ERROR: backup audit log failed",
    "description": "Backup audit logging failed to record operation",
    "common_causes": "Audit system issues, log file problems, permission errors, configuration mistakes",
    "resolution": "Check audit system, verify log files, fix permissions, correct configuration"
  },
  {
    "title": "ERROR: WAL recovery conflict timeout",
    "description": "WAL recovery conflict timeout exceeded during standby operation",
    "common_causes": "Long-running queries, conflict resolution delays, timeout configuration, resource constraints",
    "resolution": "Optimize queries, improve conflict resolution, adjust timeouts, allocate resources"
  },
  {
    "title": "ERROR: backup disaster recovery failed",
    "description": "Disaster recovery backup operation failed",
    "common_causes": "DR site issues, network connectivity, configuration differences, resource unavailability",
    "resolution": "Check DR site status, ensure connectivity, align configurations, verify resource availability"
  },
  {
    "title": "ERROR: restore publication failed",
    "description": "Publication restoration failed during logical replication setup",
    "common_causes": "Publication definition issues, table selection problems, permission errors, version compatibility",
    "resolution": "Fix publication definitions, verify table selection, check permissions, ensure compatibility"
  },
  {
    "title": "ERROR: backup bandwidth exceeded",
    "description": "Backup operation exceeded available network bandwidth",
    "common_causes": "Network congestion, concurrent transfers, bandwidth limits, large backup size",
    "resolution": "Optimize network usage, schedule transfers, increase bandwidth, compress backups"
  },
  {
    "title": "ERROR: streaming replication authentication",
    "description": "Streaming replication authentication failed",
    "common_causes": "Credential issues, pg_hba.conf configuration, SSL problems, role permissions",
    "resolution": "Verify credentials, update pg_hba.conf, fix SSL configuration, grant proper permissions"
  },
  {
    "title": "ERROR: backup metadata missing",
    "description": "Required backup metadata file missing",
    "common_causes": "Incomplete backup, file deletion, metadata generation failure, storage corruption",
    "resolution": "Regenerate backup, restore metadata, fix generation process, verify storage integrity"
  },
  {
    "title": "ERROR: restore subscription failed",
    "description": "Subscription restoration failed during logical replication setup",
    "common_causes": "Subscription configuration, connection issues, publication problems, permission errors",
    "resolution": "Fix subscription settings, resolve connections, verify publications, check permissions"
  },
  {
    "title": "ERROR: backup resource exhaustion",
    "description": "System resources exhausted during backup operation",
    "common_causes": "Memory shortage, CPU overload, I/O saturation, connection limits",
    "resolution": "Increase memory allocation, reduce CPU load, optimize I/O, raise connection limits"
  },
  {
    "title": "ERROR: WAL segment corruption detected",
    "description": "WAL segment corruption detected during recovery",
    "common_causes": "Storage hardware failure, file system corruption, network transfer errors, software bugs",
    "resolution": "Check storage health, repair file system, verify transfers, update software"
  },
  {
    "title": "ERROR: backup schedule conflict detected",
    "description": "Backup schedule conflict with maintenance window",
    "common_causes": "Overlapping schedules, maintenance overrun, resource conflicts, timing issues",
    "resolution": "Adjust backup schedules, optimize maintenance, resolve conflicts, improve timing coordination"
  },
  {
    "title": "ERROR: restore statistics failed",
    "description": "Statistics restoration failed during database recovery",
    "common_causes": "Statistics corruption, collection issues, permission problems, configuration errors",
    "resolution": "Regenerate statistics, fix collection process, verify permissions, correct configuration"
  },
  {
    "title": "ERROR: backup cloud sync failed",
    "description": "Cloud backup synchronization failed",
    "common_causes": "Network connectivity, API limitations, authentication issues, sync conflicts",
    "resolution": "Check network connection, handle API limits, fix authentication, resolve sync conflicts"
  },
  {
    "title": "ERROR: streaming backup disconnection",
    "description": "Streaming backup connection unexpectedly disconnected",
    "common_causes": "Network instability, server issues, timeout problems, resource exhaustion",
    "resolution": "Stabilize network, check server health, adjust timeouts, allocate resources"
  },
  {
    "title": "ERROR: restore rule recreation failed",
    "description": "Rule recreation failed during database restore",
    "common_causes": "Rule complexity, dependency issues, permission problems, syntax errors",
    "resolution": "Simplify rules, resolve dependencies, verify permissions, fix syntax"
  },
  {
    "title": "ERROR: backup integrity verification failed",
    "description": "Backup integrity verification process failed",
    "common_causes": "Verification tool issues, corrupted backup, incomplete verification, configuration problems",
    "resolution": "Update verification tools, regenerate backup, complete verification process, fix configuration"
  },
  {
    "title": "ERROR: WAL archive recovery failed",
    "description": "WAL archive recovery operation failed",
    "common_causes": "Archive corruption, missing segments, recovery configuration, timeline issues",
    "resolution": "Verify archive integrity, restore missing segments, fix recovery settings, handle timelines"
  },
  {
    "title": "ERROR: backup automation script failed",
    "description": "Automated backup script execution failed",
    "common_causes": "Script bugs, environment changes, permission issues, dependency problems",
    "resolution": "Debug scripts, adapt to changes, fix permissions, resolve dependencies"
  },
  {
    "title": "ERROR: pg_dump memory allocation failed",
    "description": "Memory allocation failed during pg_dump operation causing backup termination",
    "common_causes": "Insufficient system memory, memory leaks, large table processing, concurrent operations",
    "resolution": "Increase available memory, fix memory leaks, process tables separately, coordinate operations"
  },
  {
    "title": "ERROR: restore transaction isolation conflict",
    "description": "Transaction isolation conflict during restore operation",
    "common_causes": "Concurrent transactions, isolation level mismatch, lock conflicts, timing issues",
    "resolution": "Coordinate transactions, adjust isolation levels, resolve lock conflicts, optimize timing"
  },
  {
    "title": "ERROR: backup file permission denied",
    "description": "Permission denied when accessing backup files",
    "common_causes": "Incorrect file permissions, ownership issues, security policies, access control",
    "resolution": "Set proper permissions, fix ownership, review security policies, configure access control"
  },
  {
    "title": "ERROR: WAL archive destination unreachable",
    "description": "WAL archive destination server unreachable during archiving",
    "common_causes": "Network connectivity, server downtime, DNS resolution, firewall blocking",
    "resolution": "Check network connectivity, verify server status, fix DNS issues, configure firewall"
  },
  {
    "title": "ERROR: pg_basebackup slot conflict",
    "description": "Replication slot conflict during pg_basebackup operation",
    "common_causes": "Slot already in use, concurrent backups, slot configuration, naming conflicts",
    "resolution": "Use different slot names, coordinate backups, configure slots properly, resolve naming issues"
  },
  {
    "title": "ERROR: restore checkpoint timeout",
    "description": "Checkpoint timeout exceeded during restore operation",
    "common_causes": "Large restore operation, I/O bottlenecks, checkpoint configuration, resource constraints",
    "resolution": "Increase checkpoint timeout, optimize I/O, tune checkpoint settings, allocate resources"
  },
  {
    "title": "ERROR: backup log rotation failed",
    "description": "Backup log rotation process failed",
    "common_causes": "Log file locks, permission issues, disk space, rotation script errors",
    "resolution": "Release file locks, fix permissions, free disk space, debug rotation scripts"
  },
  {
    "title": "ERROR: streaming replication protocol mismatch",
    "description": "Protocol version mismatch in streaming replication",
    "common_causes": "Version differences, protocol compatibility, configuration mismatch, upgrade issues",
    "resolution": "Align versions, ensure compatibility, sync configurations, handle upgrades properly"
  },
  {
    "title": "ERROR: backup temp directory full",
    "description": "Temporary directory full during backup operation",
    "common_causes": "Insufficient temp space, large temporary files, cleanup failures, concurrent operations",
    "resolution": "Increase temp space, manage temp files, implement cleanup, coordinate operations"
  },
  {
    "title": "ERROR: restore foreign server failed",
    "description": "Foreign server restoration failed during database recovery",
    "common_causes": "Foreign server configuration, connection issues, permission problems, version compatibility",
    "resolution": "Fix foreign server config, resolve connections, verify permissions, ensure compatibility"
  },
  {
    "title": "ERROR: backup compression tool missing",
    "description": "Required compression tool not found for backup operation",
    "common_causes": "Tool not installed, PATH issues, version incompatibility, configuration errors",
    "resolution": "Install compression tools, fix PATH settings, ensure compatibility, correct configuration"
  },
  {
    "title": "ERROR: WAL receiver startup failed",
    "description": "WAL receiver process failed to start on standby server",
    "common_causes": "Configuration errors, resource constraints, permission issues, network problems",
    "resolution": "Fix configuration, allocate resources, verify permissions, resolve network issues"
  },
  {
    "title": "ERROR: pg_dump schema filter failed",
    "description": "Schema filtering failed during selective backup",
    "common_causes": "Filter syntax errors, schema name issues, dependency conflicts, permission problems",
    "resolution": "Fix filter syntax, verify schema names, resolve dependencies, check permissions"
  },
  {
    "title": "ERROR: restore event trigger failed",
    "description": "Event trigger restoration failed during database recovery",
    "common_causes": "Trigger definition issues, function dependencies, permission problems, event conflicts",
    "resolution": "Fix trigger definitions, resolve dependencies, verify permissions, handle event conflicts"
  },
  {
    "title": "ERROR: backup storage encryption failed",
    "description": "Storage-level encryption failed during backup",
    "common_causes": "Encryption key issues, tool configuration, hardware problems, policy violations",
    "resolution": "Verify encryption keys, configure tools properly, check hardware, comply with policies"
  },
  {
    "title": "ERROR: streaming backup version incompatible",
    "description": "Version incompatibility in streaming backup operation",
    "common_causes": "Client-server version mismatch, protocol differences, feature compatibility, upgrade issues",
    "resolution": "Align versions, handle protocol differences, ensure feature compatibility, manage upgrades"
  },
  {
    "title": "ERROR: restore user mapping failed",
    "description": "User mapping restoration failed during database recovery",
    "common_causes": "Mapping configuration, foreign server issues, permission problems, authentication failures",
    "resolution": "Fix mapping configuration, resolve foreign server issues, verify permissions, fix authentication"
  },
  {
    "title": "ERROR: backup parallel worker timeout",
    "description": "Parallel backup worker process timeout",
    "common_causes": "Worker overload, resource constraints, network delays, synchronization issues",
    "resolution": "Optimize worker load, allocate resources, reduce network delays, improve synchronization"
  },
  {
    "title": "ERROR: WAL archive command timeout",
    "description": "WAL archive command execution timeout",
    "common_causes": "Slow archive destination, network latency, command complexity, resource constraints",
    "resolution": "Optimize archive destination, reduce latency, simplify commands, allocate resources"
  },
  {
    "title": "ERROR: pg_restore connection refused",
    "description": "Connection refused during pg_restore operation",
    "common_causes": "Server unavailable, connection limits, firewall blocking, authentication issues",
    "resolution": "Ensure server availability, increase connection limits, configure firewall, fix authentication"
  },
  {
    "title": "ERROR: backup file system readonly",
    "description": "Backup destination file system mounted read-only",
    "common_causes": "File system errors, mount options, storage issues, administrative actions",
    "resolution": "Fix file system errors, adjust mount options, resolve storage issues, coordinate with admins"
  },
  {
    "title": "ERROR: restore text search config failed",
    "description": "Text search configuration restoration failed",
    "common_causes": "Configuration missing, dictionary issues, language problems, version compatibility",
    "resolution": "Install configurations, fix dictionaries, resolve language issues, ensure compatibility"
  },
  {
    "title": "ERROR: streaming replication SSL failed",
    "description": "SSL connection failed in streaming replication",
    "common_causes": "Certificate issues, SSL configuration, cipher mismatch, protocol problems",
    "resolution": "Fix certificates, configure SSL properly, align ciphers, resolve protocol issues"
  },
  {
    "title": "ERROR: backup database locked",
    "description": "Database locked preventing backup operation",
    "common_causes": "Exclusive locks, maintenance operations, long transactions, deadlock situations",
    "resolution": "Release locks, coordinate maintenance, optimize transactions, resolve deadlocks"
  },
  {
    "title": "ERROR: pg_dump data type conversion failed",
    "description": "Data type conversion failed during backup",
    "common_causes": "Type compatibility issues, custom types, encoding problems, version differences",
    "resolution": "Handle type compatibility, manage custom types, fix encoding, address version differences"
  },
  {
    "title": "ERROR: restore transform failed",
    "description": "Transform restoration failed during database recovery",
    "common_causes": "Transform definition issues, function dependencies, type problems, permission errors",
    "resolution": "Fix transform definitions, resolve dependencies, handle type issues, verify permissions"
  },
  {
    "title": "ERROR: backup cloud storage timeout",
    "description": "Cloud storage operation timeout during backup",
    "common_causes": "Network latency, API rate limits, large file transfers, service issues",
    "resolution": "Reduce latency, handle rate limits, optimize transfers, monitor service status"
  },
  {
    "title": "ERROR: WAL segment header corrupted",
    "description": "WAL segment header corruption detected",
    "common_causes": "Storage corruption, write failures, hardware issues, software bugs",
    "resolution": "Check storage integrity, verify write operations, test hardware, update software"
  },
  {
    "title": "ERROR: pg_basebackup progress tracking failed",
    "description": "Progress tracking failed during base backup",
    "common_causes": "Tracking mechanism issues, communication problems, resource constraints, tool bugs",
    "resolution": "Fix tracking mechanisms, resolve communication issues, allocate resources, update tools"
  },
  {
    "title": "ERROR: restore access method failed",
    "description": "Access method restoration failed during recovery",
    "common_causes": "Access method missing, configuration issues, dependency problems, version compatibility",
    "resolution": "Install access methods, fix configuration, resolve dependencies, ensure compatibility"
  },
  {
    "title": "ERROR: backup deduplication index corrupted",
    "description": "Backup deduplication index corruption detected",
    "common_causes": "Index corruption, storage issues, concurrent access, tool failures",
    "resolution": "Rebuild deduplication index, fix storage issues, control access, update tools"
  },
  {
    "title": "ERROR: streaming backup buffer underrun",
    "description": "Buffer underrun during streaming backup operation",
    "common_causes": "Slow data source, buffer size issues, network problems, synchronization failures",
    "resolution": "Optimize data source, adjust buffer sizes, fix network issues, improve synchronization"
  },
  {
    "title": "ERROR: restore policy failed",
    "description": "Row-level security policy restoration failed",
    "common_causes": "Policy definition issues, function dependencies, permission problems, role conflicts",
    "resolution": "Fix policy definitions, resolve dependencies, verify permissions, handle role conflicts"
  },
  {
    "title": "ERROR: backup tape library offline",
    "description": "Tape library offline during backup operation",
    "common_causes": "Hardware failure, maintenance mode, power issues, communication problems",
    "resolution": "Check hardware status, exit maintenance mode, verify power, fix communication"
  },
  {
    "title": "ERROR: WAL archive gap detected",
    "description": "Gap detected in WAL archive sequence",
    "common_causes": "Archive command failures, network interruptions, storage issues, timing problems",
    "resolution": "Fix archive commands, resolve network issues, address storage problems, improve timing"
  },
  {
    "title": "ERROR: pg_dump exclude schema failed",
    "description": "Schema exclusion failed during backup",
    "common_causes": "Exclusion pattern errors, schema dependencies, permission issues, configuration problems",
    "resolution": "Fix exclusion patterns, handle dependencies, verify permissions, correct configuration"
  },
  {
    "title": "ERROR: restore conversion failed",
    "description": "Conversion restoration failed during database recovery",
    "common_causes": "Conversion definition issues, function problems, encoding conflicts, version differences",
    "resolution": "Fix conversion definitions, resolve function issues, handle encoding, address versions"
  },
  {
    "title": "ERROR: backup monitoring disconnected",
    "description": "Backup monitoring system disconnected",
    "common_causes": "Network connectivity, monitoring service issues, authentication problems, configuration errors",
    "resolution": "Check connectivity, verify monitoring service, fix authentication, correct configuration"
  },
  {
    "title": "ERROR: streaming replication conflict resolution failed",
    "description": "Conflict resolution failed in streaming replication",
    "common_causes": "Resolution policy issues, query conflicts, resource constraints, timing problems",
    "resolution": "Review resolution policies, handle query conflicts, allocate resources, optimize timing"
  },
  {
    "title": "ERROR: backup file handle exhausted",
    "description": "File handle limit exhausted during backup",
    "common_causes": "System limits, concurrent operations, resource leaks, configuration issues",
    "resolution": "Increase file handle limits, coordinate operations, fix resource leaks, adjust configuration"
  },
  {
    "title": "ERROR: pg_restore data corruption detected",
    "description": "Data corruption detected during restore operation",
    "common_causes": "Backup corruption, transfer errors, storage issues, restore tool problems",
    "resolution": "Verify backup integrity, check transfers, fix storage issues, update restore tools"
  },
  {
    "title": "ERROR: backup scheduler conflict",
    "description": "Backup scheduler detected conflicting operations",
    "common_causes": "Overlapping schedules, resource conflicts, priority issues, timing problems",
    "resolution": "Adjust schedules, resolve resource conflicts, set priorities, optimize timing"
  },
  {
    "title": "ERROR: WAL receiver authentication timeout",
    "description": "Authentication timeout in WAL receiver process",
    "common_causes": "Slow authentication, network latency, server load, timeout configuration",
    "resolution": "Optimize authentication, reduce latency, manage server load, adjust timeouts"
  },
  {
    "title": "ERROR: pg_dump transaction snapshot failed",
    "description": "Transaction snapshot acquisition failed during backup",
    "common_causes": "Snapshot isolation issues, concurrent transactions, resource constraints, timing problems",
    "resolution": "Handle isolation properly, coordinate transactions, allocate resources, optimize timing"
  },
  {
    "title": "ERROR: restore language failed",
    "description": "Procedural language restoration failed",
    "common_causes": "Language not installed, version mismatch, dependency issues, permission problems",
    "resolution": "Install languages, match versions, resolve dependencies, verify permissions"
  },
  {
    "title": "ERROR: backup cloud region unavailable",
    "description": "Cloud storage region unavailable during backup",
    "common_causes": "Regional outages, service disruptions, network routing, configuration issues",
    "resolution": "Use alternative regions, wait for service restoration, fix routing, update configuration"
  },
  {
    "title": "ERROR: streaming backup protocol error",
    "description": "Protocol error in streaming backup communication",
    "common_causes": "Protocol violations, version mismatch, communication errors, implementation bugs",
    "resolution": "Fix protocol compliance, align versions, resolve communication issues, update implementations"
  },
  {
    "title": "ERROR: restore default privileges failed",
    "description": "Default privileges restoration failed",
    "common_causes": "Privilege definition issues, role problems, schema conflicts, permission errors",
    "resolution": "Fix privilege definitions, resolve role issues, handle schema conflicts, verify permissions"
  },
  {
    "title": "ERROR: backup media write protected",
    "description": "Backup media is write protected",
    "common_causes": "Hardware write protection, media settings, administrative controls, device issues",
    "resolution": "Remove write protection, adjust media settings, check administrative controls, fix device issues"
  },
  {
    "title": "ERROR: WAL archive restore command failed",
    "description": "WAL archive restore command execution failed",
    "common_causes": "Command syntax errors, permission issues, network problems, storage access failures",
    "resolution": "Fix command syntax, verify permissions, resolve network issues, ensure storage access"
  },
  {
    "title": "ERROR: pg_basebackup tablespace mapping failed",
    "description": "Tablespace mapping failed during base backup",
    "common_causes": "Mapping configuration errors, path issues, permission problems, storage access failures",
    "resolution": "Fix mapping configuration, resolve path issues, verify permissions, ensure storage access"
  },
  {
    "title": "ERROR: restore large object metadata failed",
    "description": "Large object metadata restoration failed",
    "common_causes": "Metadata corruption, permission issues, storage problems, tool limitations",
    "resolution": "Fix metadata corruption, verify permissions, resolve storage issues, update tools"
  },
  {
    "title": "ERROR: backup differential baseline missing",
    "description": "Differential backup baseline not found",
    "common_causes": "Baseline deletion, storage issues, backup rotation problems, configuration errors",
    "resolution": "Restore baseline backup, fix storage issues, adjust rotation policies, correct configuration"
  },
  {
    "title": "ERROR: streaming replication timeline confusion",
    "description": "Timeline confusion in streaming replication",
    "common_causes": "Timeline switches, recovery conflicts, configuration issues, synchronization problems",
    "resolution": "Clarify timeline history, resolve conflicts, fix configuration, improve synchronization"
  },
  {
    "title": "ERROR: backup process memory leak",
    "description": "Memory leak detected in backup process",
    "common_causes": "Process bugs, resource management issues, large data processing, tool problems",
    "resolution": "Fix process bugs, improve resource management, optimize data processing, update tools"
  },
  {
    "title": "ERROR: pg_restore dependency resolution failed",
    "description": "Dependency resolution failed during restore",
    "common_causes": "Circular dependencies, missing objects, dependency conflicts, restore order issues",
    "resolution": "Resolve circular dependencies, restore missing objects, handle conflicts, optimize restore order"
  },
  {
    "title": "ERROR: backup cloud API rate limited",
    "description": "Cloud API rate limiting during backup operation",
    "common_causes": "API usage limits, concurrent requests, service restrictions, configuration issues",
    "resolution": "Manage API usage, reduce concurrent requests, handle restrictions, optimize configuration"
  },
  {
    "title": "ERROR: WAL sender authentication failed",
    "description": "Authentication failed in WAL sender process",
    "common_causes": "Credential issues, authentication configuration, SSL problems, permission errors",
    "resolution": "Verify credentials, fix authentication config, resolve SSL issues, check permissions"
  },
  {
    "title": "ERROR: pg_dump custom format corruption",
    "description": "Custom format corruption detected in pg_dump output",
    "common_causes": "Tool bugs, storage corruption, transfer errors, format compatibility issues",
    "resolution": "Update tools, fix storage issues, verify transfers, ensure format compatibility"
  },
  {
    "title": "ERROR: restore security label failed",
    "description": "Security label restoration failed",
    "common_causes": "Security provider missing, label configuration issues, permission problems, policy conflicts",
    "resolution": "Install security providers, fix label configuration, verify permissions, resolve policy conflicts"
  },
  {
    "title": "ERROR: backup storage tiering failed",
    "description": "Storage tiering operation failed during backup",
    "common_causes": "Tiering policy issues, storage availability, performance problems, configuration errors",
    "resolution": "Review tiering policies, ensure storage availability, optimize performance, fix configuration"
  },
  {
    "title": "ERROR: streaming backup checksum mismatch",
    "description": "Checksum mismatch in streaming backup data",
    "common_causes": "Data corruption, transfer errors, checksum calculation issues, tool problems",
    "resolution": "Verify data integrity, check transfers, fix checksum calculation, update tools"
  },
  {
    "title": "ERROR: restore comment failed",
    "description": "Object comment restoration failed",
    "common_causes": "Comment encoding issues, object missing, permission problems, tool limitations",
    "resolution": "Fix encoding issues, ensure objects exist, verify permissions, update tools"
  },
  {
    "title": "ERROR: backup incremental chain broken",
    "description": "Incremental backup chain integrity broken",
    "common_causes": "Missing incremental backups, chain corruption, storage issues, retention problems",
    "resolution": "Restore missing backups, fix chain corruption, resolve storage issues, adjust retention"
  },
  {
    "title": "ERROR: WAL archive compression failed",
    "description": "WAL archive compression operation failed",
    "common_causes": "Compression tool issues, resource constraints, configuration problems, storage limitations",
    "resolution": "Fix compression tools, allocate resources, correct configuration, address storage limits"
  },
  {
    "title": "ERROR: pg_basebackup WAL streaming failed",
    "description": "WAL streaming failed during base backup",
    "common_causes": "Streaming configuration, network issues, resource constraints, synchronization problems",
    "resolution": "Fix streaming configuration, resolve network issues, allocate resources, improve synchronization"
  },
  {
    "title": "ERROR: restore foreign table failed",
    "description": "Foreign table restoration failed",
    "common_causes": "Foreign server issues, wrapper problems, permission errors, configuration mistakes",
    "resolution": "Fix foreign server issues, resolve wrapper problems, verify permissions, correct configuration"
  },
  {
    "title": "ERROR: backup disaster recovery site unreachable",
    "description": "Disaster recovery site unreachable during backup",
    "common_causes": "Network connectivity, site downtime, routing issues, firewall blocking",
    "resolution": "Check connectivity, verify site status, fix routing issues, configure firewall"
  },
  {
    "title": "ERROR: streaming replication slot overflow",
    "description": "Replication slot overflow detected",
    "common_causes": "Slow consumer, high write rate, slot configuration, resource constraints",
    "resolution": "Optimize consumer, manage write rates, configure slots properly, allocate resources"
  },
  {
    "title": "ERROR: backup file corruption during transfer",
    "description": "File corruption detected during backup transfer",
    "common_causes": "Network errors, transfer tool issues, storage problems, integrity check failures",
    "resolution": "Fix network issues, update transfer tools, resolve storage problems, implement integrity checks"
  },
  {
    "title": "ERROR: pg_restore object ordering failed",
    "description": "Object ordering failed during restore operation",
    "common_causes": "Dependency analysis issues, circular references, ordering algorithm problems, tool bugs",
    "resolution": "Fix dependency analysis, resolve circular references, improve ordering algorithms, update tools"
  },
  {
    "title": "ERROR: backup cloud multipart upload failed",
    "description": "Cloud multipart upload failed during backup",
    "common_causes": "Network interruptions, part size issues, API problems, timeout errors",
    "resolution": "Handle network interruptions, optimize part sizes, fix API issues, adjust timeouts"
  },
  {
    "title": "ERROR: WAL receiver process hung",
    "description": "WAL receiver process appears to be hung",
    "common_causes": "Process deadlock, resource exhaustion, network stall, synchronization issues",
    "resolution": "Resolve deadlocks, allocate resources, fix network issues, improve synchronization"
  },
  {
    "title": "ERROR: pg_dump include table pattern failed",
    "description": "Table inclusion pattern matching failed",
    "common_causes": "Pattern syntax errors, table name issues, schema problems, permission conflicts",
    "resolution": "Fix pattern syntax, verify table names, resolve schema issues, check permissions"
  },
  {
    "title": "ERROR: restore procedural language failed",
    "description": "Procedural language restoration failed",
    "common_causes": "Language installation issues, version compatibility, dependency problems, permission errors",
    "resolution": "Install languages properly, ensure compatibility, resolve dependencies, verify permissions"
  },
  {
    "title": "ERROR: backup storage snapshot failed",
    "description": "Storage snapshot creation failed during backup",
    "common_causes": "Snapshot service issues, storage limitations, permission problems, configuration errors",
    "resolution": "Fix snapshot service, address storage limits, verify permissions, correct configuration"
  },
  {
    "title": "ERROR: streaming backup flow control failed",
    "description": "Flow control failed in streaming backup",
    "common_causes": "Buffer management issues, rate limiting problems, synchronization failures, resource constraints",
    "resolution": "Fix buffer management, resolve rate limiting, improve synchronization, allocate resources"
  },
  {
    "title": "ERROR: restore table inheritance failed",
    "description": "Table inheritance restoration failed",
    "common_causes": "Inheritance hierarchy issues, constraint conflicts, dependency problems, permission errors",
    "resolution": "Fix inheritance hierarchy, resolve constraint conflicts, handle dependencies, verify permissions"
  },
  {
    "title": "ERROR: backup retention enforcement failed",
    "description": "Backup retention policy enforcement failed",
    "common_causes": "Policy configuration errors, enforcement tool issues, storage problems, timing conflicts",
    "resolution": "Fix policy configuration, update enforcement tools, resolve storage issues, optimize timing"
  },
  {
    "title": "ERROR: WAL archive integrity check failed",
    "description": "WAL archive integrity verification failed",
    "common_causes": "Archive corruption, checksum mismatches, storage issues, verification tool problems",
    "resolution": "Fix archive corruption, verify checksums, resolve storage issues, update verification tools"
  },
  {
    "title": "ERROR: pg_basebackup server version mismatch",
    "description": "Server version mismatch in pg_basebackup",
    "common_causes": "Version compatibility issues, client-server mismatch, feature differences, protocol problems",
    "resolution": "Ensure version compatibility, align client-server versions, handle feature differences, fix protocols"
  },
  {
    "title": "ERROR: restore partition table failed",
    "description": "Partition table restoration failed",
    "common_causes": "Partition definition issues, constraint problems, inheritance conflicts, dependency errors",
    "resolution": "Fix partition definitions, resolve constraint issues, handle inheritance conflicts, fix dependencies"
  },
  {
    "title": "ERROR: backup cloud bucket access denied",
    "description": "Cloud storage bucket access denied during backup",
    "common_causes": "Permission issues, bucket policies, authentication problems, configuration errors",
    "resolution": "Fix permissions, update bucket policies, resolve authentication, correct configuration"
  },
  {
    "title": "ERROR: streaming replication lag spike detected",
    "description": "Sudden spike in streaming replication lag",
    "common_causes": "Network congestion, server load spikes, large transactions, resource contention",
    "resolution": "Reduce network congestion, manage server load, optimize transactions, resolve resource contention"
  },
  {
    "title": "ERROR: backup process resource limit exceeded",
    "description": "Resource limit exceeded by backup process",
    "common_causes": "Memory limits, CPU constraints, I/O limitations, process limits",
    "resolution": "Increase memory limits, allocate CPU resources, optimize I/O, adjust process limits"
  },
  {
    "title": "ERROR: pg_restore schema creation failed",
    "description": "Schema creation failed during restore",
    "common_causes": "Schema name conflicts, permission issues, dependency problems, existing objects",
    "resolution": "Resolve name conflicts, verify permissions, handle dependencies, manage existing objects"
  },
  {
    "title": "ERROR: backup differential merge failed",
    "description": "Differential backup merge operation failed",
    "common_causes": "Merge algorithm issues, data conflicts, storage problems, tool limitations",
    "resolution": "Fix merge algorithms, resolve data conflicts, address storage issues, update tools"
  },
  {
    "title": "ERROR: WAL sender process overloaded",
    "description": "WAL sender process overloaded with requests",
    "common_causes": "Too many standby servers, high replication load, resource constraints, configuration issues",
    "resolution": "Reduce standby count, manage replication load, allocate resources, optimize configuration"
  },
  {
    "title": "ERROR: pg_dump binary upgrade mode failed",
    "description": "Binary upgrade mode failed in pg_dump",
    "common_causes": "Version compatibility issues, upgrade tool problems, data format conflicts, dependency issues",
    "resolution": "Ensure version compatibility, fix upgrade tools, resolve format conflicts, handle dependencies"
  },
  {
    "title": "ERROR: restore row security policy failed",
    "description": "Row security policy restoration failed",
    "common_causes": "Policy definition errors, function dependencies, role conflicts, permission issues",
    "resolution": "Fix policy definitions, resolve function dependencies, handle role conflicts, verify permissions"
  },
  {
    "title": "ERROR: backup cloud transfer acceleration failed",
    "description": "Cloud transfer acceleration failed during backup",
    "common_causes": "Acceleration service issues, network configuration, endpoint problems, feature limitations",
    "resolution": "Fix acceleration service, configure network properly, resolve endpoint issues, handle limitations"
  },
  {
    "title": "ERROR: streaming backup connection pool exhausted",
    "description": "Connection pool exhausted during streaming backup",
    "common_causes": "Pool size limits, connection leaks, concurrent operations, resource constraints",
    "resolution": "Increase pool size, fix connection leaks, coordinate operations, allocate resources"
  },
  {
    "title": "ERROR: restore generated column failed",
    "description": "Generated column restoration failed",
    "common_causes": "Expression evaluation issues, dependency problems, data type conflicts, version compatibility",
    "resolution": "Fix expression evaluation, resolve dependencies, handle data type conflicts, ensure compatibility"
  },
  {
    "title": "ERROR: backup tape cartridge unreadable",
    "description": "Tape cartridge unreadable during backup operation",
    "common_causes": "Media degradation, drive compatibility, cleaning issues, hardware problems",
    "resolution": "Replace degraded media, ensure drive compatibility, clean tape drives, fix hardware issues"
  },
  {
    "title": "ERROR: WAL archive parallel processing failed",
    "description": "Parallel processing of WAL archives failed",
    "common_causes": "Synchronization issues, resource contention, process coordination, tool limitations",
    "resolution": "Improve synchronization, resolve resource contention, coordinate processes better, update tools"
  },
  {
    "title": "ERROR: pg_basebackup exclude WAL failed",
    "description": "WAL exclusion failed during base backup",
    "common_causes": "Exclusion configuration errors, WAL streaming issues, synchronization problems, tool bugs",
    "resolution": "Fix exclusion configuration, resolve WAL streaming, improve synchronization, update tools"
  },
  {
    "title": "ERROR: restore identity column failed",
    "description": "Identity column restoration failed",
    "common_causes": "Identity sequence issues, column definition problems, data conflicts, version compatibility",
    "resolution": "Fix identity sequences, resolve column definitions, handle data conflicts, ensure compatibility"
  },
  {
    "title": "ERROR: backup cloud lifecycle policy conflict",
    "description": "Cloud storage lifecycle policy conflict during backup",
    "common_causes": "Policy configuration conflicts, retention settings, storage class issues, timing problems",
    "resolution": "Resolve policy conflicts, adjust retention settings, fix storage classes, optimize timing"
  },
  {
    "title": "ERROR: streaming replication hot standby feedback failed",
    "description": "Hot standby feedback mechanism failed",
    "common_causes": "Feedback configuration issues, communication problems, query conflicts, timing issues",
    "resolution": "Fix feedback configuration, resolve communication issues, handle query conflicts, optimize timing"
  },
  {
    "title": "ERROR: backup process signal handling failed",
    "description": "Signal handling failed in backup process",
    "common_causes": "Signal configuration issues, process state problems, system limitations, tool bugs",
    "resolution": "Fix signal configuration, resolve process state issues, handle system limitations, update tools"
  },
  {
    "title": "ERROR: pg_restore trigger dependency failed",
    "description": "Trigger dependency resolution failed during restore",
    "common_causes": "Circular trigger dependencies, function missing, timing issues, dependency analysis problems",
    "resolution": "Resolve circular dependencies, ensure functions exist, optimize timing, improve dependency analysis"
  },
  {
    "title": "ERROR: backup storage deduplication ratio poor",
    "description": "Storage deduplication achieved poor ratio",
    "common_causes": "Data characteristics, deduplication algorithm, block size issues, already deduplicated data",
    "resolution": "Analyze data patterns, try different algorithms, optimize block sizes, handle pre-deduplicated data"
  },
  {
    "title": "ERROR: WAL receiver timeline switch failed",
    "description": "Timeline switch failed in WAL receiver",
    "common_causes": "Timeline confusion, recovery conflicts, synchronization issues, configuration problems",
    "resolution": "Clarify timeline history, resolve recovery conflicts, improve synchronization, fix configuration"
  },
  {
    "title": "ERROR: pg_dump exclude data failed",
    "description": "Data exclusion failed during backup",
    "common_causes": "Exclusion pattern errors, data filtering issues, tool limitations, configuration problems",
    "resolution": "Fix exclusion patterns, resolve filtering issues, update tools, correct configuration"
  },
  {
    "title": "ERROR: restore check constraint failed",
    "description": "Check constraint restoration failed",
    "common_causes": "Constraint validation errors, data inconsistency, expression issues, dependency problems",
    "resolution": "Fix constraint validation, ensure data consistency, resolve expression issues, handle dependencies"
  },
  {
    "title": "ERROR: backup cloud cross-region replication failed",
    "description": "Cross-region replication failed during cloud backup",
    "common_causes": "Network connectivity, region availability, replication configuration, service limitations",
    "resolution": "Check connectivity, verify region availability, fix replication config, handle service limits"
  },
  {
    "title": "ERROR: streaming backup data validation failed",
    "description": "Data validation failed during streaming backup",
    "common_causes": "Data corruption, validation algorithm issues, checksum problems, tool limitations",
    "resolution": "Fix data corruption, improve validation algorithms, resolve checksum issues, update tools"
  },
  {
    "title": "ERROR: restore exclusion constraint failed",
    "description": "Exclusion constraint restoration failed",
    "common_causes": "Constraint definition issues, index problems, operator conflicts, data violations",
    "resolution": "Fix constraint definitions, resolve index issues, handle operator conflicts, clean data violations"
  },
  {
    "title": "ERROR: backup automated testing failed",
    "description": "Automated backup testing failed",
    "common_causes": "Test configuration issues, validation failures, environment problems, tool limitations",
    "resolution": "Fix test configuration, resolve validation issues, address environment problems, update tools"
  }
];