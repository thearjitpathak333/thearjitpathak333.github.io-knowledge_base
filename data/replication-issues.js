// Auto-generated from replication-issues.json
window.replication_issues = [
  {
    "title": "ERROR: requested WAL segment has already been removed",
    "description": "A standby server or recovery process cannot access required WAL files because they have been removed from the primary server due to retention policies.",
    "common_causes": "wal_keep_segments set too low, replication slot not configured, standby server offline too long, high WAL generation rate exceeding retention.",
    "resolution": "- Configure replication slots: `SELECT pg_create_physical_replication_slot('standby_slot');`.\\n- Increase wal_keep_segments in postgresql.conf.\\n- Set max_slot_wal_keep_size to retain WAL for slots.\\n- Take fresh base backup for standby server.\\n- Monitor WAL generation rate: `SELECT * FROM pg_stat_replication;`."
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 1",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 1)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 1",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 1)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 2",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 2)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 2",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 2)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 3",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 3)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 3",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 3)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 4",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 4)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 4",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 4)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 5",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 5)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 5",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 5)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 6",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 6)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 6",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 6)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 7",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 7)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 7",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 7)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 8",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 8)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 8",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 8)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 9",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 9)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 9",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 9)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 10",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 10)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 10",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 10)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 11",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 11)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 11",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 11)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 12",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 12)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 12",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 12)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 13",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 13)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 13",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 13)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 14",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 14)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 14",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 14)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 15",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 15)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 15",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 15)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 16",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 16)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 16",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 16)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 17",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 17)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 17",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 17)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 18",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 18)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 18",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 18)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 19",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 19)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 19",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 19)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 20",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 20)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 20",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 20)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 21",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 21)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 21",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 21)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 22",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 22)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 22",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 22)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 23",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 23)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 23",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 23)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 24",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 24)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 24",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 24)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 25",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 25)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 25",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 25)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 26",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 26)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 26",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 26)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 27",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 27)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 27",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 27)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 28",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 28)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 28",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 28)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 29",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 29)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 29",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 29)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 30",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 30)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 30",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 30)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 31",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 31)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 31",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 31)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 32",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 32)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 32",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 32)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 33",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 33)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 33",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 33)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 34",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 34)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 34",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 34)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 35",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 35)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 35",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 35)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 36",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 36)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 36",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 36)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 37",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 37)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 37",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 37)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 38",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 38)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 38",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 38)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 39",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 39)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 39",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 39)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 40",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 40)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 40",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 40)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 41",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 41)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 41",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 41)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 42",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 42)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 42",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 42)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 43",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 43)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 43",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 43)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 44",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 44)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 44",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 44)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 45",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 45)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 45",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 45)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 46",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 46)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 46",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 46)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 47",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 47)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 47",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 47)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 48",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 48)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 48",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 48)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 49",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 49)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 49",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 49)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 50",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 50)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 50",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 50)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 51",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 51)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 51",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 51)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 52",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 52)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 52",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 52)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 53",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 53)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 53",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 53)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 54",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 54)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 54",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 54)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 55",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 55)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 55",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 55)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 56",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 56)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 56",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 56)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 57",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 57)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 57",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 57)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 58",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 58)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 58",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 58)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 59",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 59)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 59",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 59)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 60",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 60)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 60",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 60)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 61",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 61)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 61",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 61)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 62",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 62)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 62",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 62)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 63",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 63)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 63",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 63)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 64",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 64)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 64",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 64)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 65",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 65)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 65",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 65)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 66",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 66)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 66",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 66)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 67",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 67)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 67",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 67)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 68",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 68)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 68",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 68)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 69",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 69)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 69",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 69)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 70",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 70)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 70",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 70)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 71",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 71)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 71",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 71)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 72",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 72)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 72",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 72)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 73",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 73)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 73",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 73)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 74",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 74)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 74",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 74)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 75",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 75)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 75",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 75)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 76",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 76)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 76",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 76)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 77",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 77)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 77",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 77)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 78",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 78)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 78",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 78)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 79",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 79)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 79",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 79)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 80",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 80)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 80",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 80)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 81",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 81)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 81",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 81)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 82",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 82)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 82",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 82)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 83",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 83)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 83",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 83)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 84",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 84)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 84",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 84)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 85",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 85)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 85",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 85)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 86",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 86)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 86",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 86)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 87",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 87)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 87",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 87)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 88",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 88)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 88",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 88)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 89",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 89)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 89",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 89)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 90",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 90)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 90",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 90)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 91",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 91)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 91",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 91)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 92",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 92)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 92",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 92)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 93",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 93)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 93",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 93)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 94",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 94)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 94",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 94)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 95",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 95)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 95",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 95)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 96",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 96)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 96",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 96)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 97",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 97)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 97",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 97)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 98",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 98)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 98",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 98)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 99",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 99)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "WARNING: Replication slot disk usage high 99",
    "description": "Replication slot consuming excessive disk space due to WAL retention (Variation 99)",
    "common_causes": "Inactive replication slots, slow standby servers, high WAL generation, slot configuration issues",
    "resolution": "Remove inactive slots, optimize standby performance, tune WAL settings, review slot configuration"
  },
  {
    "title": "ERROR: Replication lag threshold exceeded 100",
    "description": "Standby server replication lag has exceeded acceptable thresholds (Variation 100)",
    "common_causes": "Network latency, standby server overload, large transactions, insufficient resources",
    "resolution": "Optimize network connectivity, upgrade standby hardware, optimize large transactions, increase resources"
  },
  {
    "title": "ERROR: could not connect to the primary server",
    "description": "Standby server unable to establish connection to primary server for replication",
    "common_causes": "Network connectivity issues, firewall blocking, primary server down, authentication failure",
    "resolution": "Check network connectivity, verify firewall rules, ensure primary server is running, validate authentication credentials"
  },
  {
    "title": "ERROR: replication slot does not exist",
    "description": "Attempting to use a replication slot that has been dropped or never created",
    "common_causes": "Slot manually dropped, slot name typo, slot creation failed, slot cleanup process",
    "resolution": "Recreate replication slot, verify slot name spelling, check slot creation logs, review cleanup policies"
  },
  {
    "title": "WARNING: replication connection timeout",
    "description": "Replication connection experiencing frequent timeouts",
    "common_causes": "Network instability, high latency, server overload, TCP timeout settings",
    "resolution": "Optimize network configuration, adjust timeout parameters, monitor server resources, implement connection pooling"
  },
  {
    "title": "ERROR: WAL receiver process crashed",
    "description": "WAL receiver process on standby server has terminated unexpectedly",
    "common_causes": "Memory issues, corrupted WAL data, system resource exhaustion, software bugs",
    "resolution": "Check system memory, validate WAL integrity, monitor resource usage, update PostgreSQL version"
  },
  {
    "title": "ERROR: streaming replication authentication failed",
    "description": "Authentication failure when establishing streaming replication connection",
    "common_causes": "Incorrect credentials, pg_hba.conf misconfiguration, user permissions, SSL certificate issues",
    "resolution": "Verify replication user credentials, update pg_hba.conf, grant proper permissions, check SSL configuration"
  },
  {
    "title": "WARNING: replication delay increasing",
    "description": "Replication delay between primary and standby is continuously growing",
    "common_causes": "Heavy write load, insufficient standby resources, network bandwidth limitations, large transactions",
    "resolution": "Scale standby resources, optimize network bandwidth, break down large transactions, implement parallel replication"
  },
  {
    "title": "ERROR: logical replication worker failed",
    "description": "Logical replication worker process has failed to start or crashed",
    "common_causes": "Subscription configuration errors, publication issues, schema mismatches, resource constraints",
    "resolution": "Review subscription settings, verify publication configuration, align schemas, allocate more resources"
  },
  {
    "title": "ERROR: replication origin not found",
    "description": "Specified replication origin does not exist in the system",
    "common_causes": "Origin dropped manually, origin name mismatch, replication setup incomplete, system corruption",
    "resolution": "Recreate replication origin, verify origin name, complete replication setup, check system integrity"
  },
  {
    "title": "WARNING: WAL sender process high CPU usage",
    "description": "WAL sender process consuming excessive CPU resources",
    "common_causes": "High replication traffic, inefficient queries, multiple standby servers, system bottlenecks",
    "resolution": "Optimize replication queries, balance standby load, upgrade hardware, tune system parameters"
  },
  {
    "title": "ERROR: synchronous replication timeout",
    "description": "Synchronous replication operation has timed out waiting for standby confirmation",
    "common_causes": "Standby server unavailable, network issues, synchronous_commit settings, standby overload",
    "resolution": "Check standby availability, fix network issues, adjust synchronous_commit, optimize standby performance"
  },
  {
    "title": "ERROR: replication slot restart_lsn behind",
    "description": "Replication slot restart_lsn is too far behind current WAL position",
    "common_causes": "Standby offline too long, high WAL generation, insufficient WAL retention, slot not advancing",
    "resolution": "Take fresh base backup, increase WAL retention, monitor slot advancement, restart replication"
  },
  {
    "title": "WARNING: multiple replication slots inactive",
    "description": "Several replication slots are showing as inactive simultaneously",
    "common_causes": "Multiple standby failures, network outage, primary server issues, maintenance activities",
    "resolution": "Check standby server status, verify network connectivity, investigate primary server health, coordinate maintenance"
  },
  {
    "title": "ERROR: hot standby conflict with recovery",
    "description": "Query on hot standby conflicts with recovery process",
    "common_causes": "Long-running queries, vacuum operations on primary, hot_standby_feedback disabled, query cancellation",
    "resolution": "Enable hot_standby_feedback, optimize query duration, coordinate vacuum operations, implement query retry logic"
  },
  {
    "title": "ERROR: replication protocol version mismatch",
    "description": "Primary and standby servers have incompatible replication protocol versions",
    "common_causes": "PostgreSQL version mismatch, upgrade incomplete, configuration inconsistency, binary incompatibility",
    "resolution": "Align PostgreSQL versions, complete upgrade process, verify configuration consistency, rebuild standby"
  },
  {
    "title": "WARNING: WAL archiving falling behind",
    "description": "WAL archiving process cannot keep up with WAL generation rate",
    "common_causes": "Slow archive destination, high write activity, archive command inefficiency, storage bottlenecks",
    "resolution": "Optimize archive destination, improve archive command, increase storage performance, implement parallel archiving"
  },
  {
    "title": "ERROR: logical replication schema mismatch",
    "description": "Schema differences between publisher and subscriber causing replication failure",
    "common_causes": "DDL changes not replicated, manual schema modifications, version differences, missing objects",
    "resolution": "Synchronize schemas, replicate DDL changes, avoid manual modifications, ensure version compatibility"
  },
  {
    "title": "ERROR: replication connection refused",
    "description": "Connection to replication server is being refused",
    "common_causes": "Server not accepting connections, port blocked, max_connections exceeded, service down",
    "resolution": "Check server status, verify port accessibility, increase max_connections, restart services"
  },
  {
    "title": "WARNING: standby server falling behind primary",
    "description": "Standby server is consistently lagging behind primary server",
    "common_causes": "Resource constraints, network latency, large transaction processing, inefficient queries",
    "resolution": "Upgrade standby resources, optimize network, break down transactions, improve query efficiency"
  },
  {
    "title": "ERROR: WAL segment corruption detected",
    "description": "Corruption detected in WAL segment during replication",
    "common_causes": "Storage hardware issues, filesystem corruption, network transmission errors, software bugs",
    "resolution": "Check storage health, repair filesystem, verify network integrity, restore from backup"
  },
  {
    "title": "ERROR: replication user permission denied",
    "description": "Replication user lacks necessary permissions for replication operations",
    "common_causes": "Insufficient privileges, role not granted, pg_hba.conf restrictions, database access denied",
    "resolution": "Grant replication privileges, assign proper roles, update pg_hba.conf, ensure database access"
  },
  {
    "title": "WARNING: cascading replication delay",
    "description": "Cascading replication setup experiencing cumulative delays",
    "common_causes": "Multiple replication hops, resource constraints, network latency accumulation, configuration issues",
    "resolution": "Optimize replication topology, allocate more resources, reduce network hops, tune configuration"
  },
  {
    "title": "ERROR: publication does not exist",
    "description": "Logical replication subscription references non-existent publication",
    "common_causes": "Publication dropped, name mismatch, publisher connection issues, setup incomplete",
    "resolution": "Recreate publication, verify publication name, check publisher connection, complete setup"
  },
  {
    "title": "ERROR: replication slot active on wrong database",
    "description": "Replication slot is active on incorrect database",
    "common_causes": "Database name mismatch, slot created on wrong database, configuration error, migration issues",
    "resolution": "Drop and recreate slot on correct database, verify database names, fix configuration, handle migration"
  },
  {
    "title": "WARNING: WAL receiver process restarting frequently",
    "description": "WAL receiver process is restarting more often than expected",
    "common_causes": "Connection instability, memory issues, configuration problems, network interruptions",
    "resolution": "Stabilize connections, check memory usage, review configuration, improve network reliability"
  },
  {
    "title": "ERROR: standby server promotion failed",
    "description": "Attempt to promote standby server to primary has failed",
    "common_causes": "Recovery conflicts, incomplete WAL replay, system resource issues, configuration problems",
    "resolution": "Resolve recovery conflicts, ensure complete WAL replay, allocate resources, fix configuration"
  },
  {
    "title": "ERROR: logical replication initial sync failed",
    "description": "Initial synchronization for logical replication has failed",
    "common_causes": "Large table size, timeout issues, resource constraints, schema conflicts",
    "resolution": "Increase timeout values, allocate more resources, resolve schema conflicts, use parallel sync"
  },
  {
    "title": "WARNING: replication monitoring alerts",
    "description": "Multiple replication monitoring systems are generating alerts",
    "common_causes": "Threshold breaches, system degradation, configuration drift, monitoring sensitivity",
    "resolution": "Review alert thresholds, investigate system health, align configurations, tune monitoring sensitivity"
  },
  {
    "title": "ERROR: WAL streaming interrupted",
    "description": "WAL streaming connection has been interrupted unexpectedly",
    "common_causes": "Network disconnection, server restart, resource exhaustion, connection limits",
    "resolution": "Check network stability, verify server status, monitor resources, adjust connection limits"
  },
  {
    "title": "ERROR: replication conflict with vacuum",
    "description": "Replication process conflicts with vacuum operations",
    "common_causes": "Vacuum cleanup removing needed tuples, hot_standby_feedback issues, timing conflicts",
    "resolution": "Enable hot_standby_feedback, coordinate vacuum timing, adjust vacuum settings, implement delays"
  },
  {
    "title": "WARNING: standby server disk space low",
    "description": "Standby server is running low on disk space affecting replication",
    "common_causes": "WAL accumulation, log file growth, insufficient disk allocation, cleanup failures",
    "resolution": "Clean up old files, increase disk space, implement automated cleanup, monitor disk usage"
  },
  {
    "title": "ERROR: logical replication worker timeout",
    "description": "Logical replication worker has timed out during operation",
    "common_causes": "Long-running transactions, network delays, resource contention, configuration limits",
    "resolution": "Optimize transactions, improve network performance, resolve resource contention, adjust timeouts"
  },
  {
    "title": "ERROR: replication slot confirmed_flush_lsn not advancing",
    "description": "Replication slot's confirmed flush LSN is not progressing",
    "common_causes": "Standby not acknowledging, network issues, standby overload, configuration problems",
    "resolution": "Check standby acknowledgments, fix network issues, optimize standby performance, review configuration"
  },
  {
    "title": "WARNING: primary server WAL generation rate high",
    "description": "Primary server is generating WAL at an unusually high rate",
    "common_causes": "Heavy write workload, bulk operations, inefficient queries, application changes",
    "resolution": "Optimize write operations, batch bulk operations, improve query efficiency, review application changes"
  },
  {
    "title": "ERROR: standby server recovery conflict",
    "description": "Recovery process on standby server has encountered conflicts",
    "common_causes": "Query interference, vacuum conflicts, lock conflicts, resource competition",
    "resolution": "Coordinate query execution, manage vacuum operations, resolve lock conflicts, allocate resources"
  },
  {
    "title": "ERROR: replication connection SSL error",
    "description": "SSL-related error in replication connection",
    "common_causes": "Certificate issues, SSL configuration mismatch, encryption problems, protocol errors",
    "resolution": "Verify certificates, align SSL configuration, fix encryption settings, update protocols"
  },
  {
    "title": "WARNING: multiple standby servers out of sync",
    "description": "Multiple standby servers are showing synchronization issues",
    "common_causes": "Network partitioning, resource constraints, configuration differences, primary issues",
    "resolution": "Check network connectivity, balance resources, standardize configuration, investigate primary health"
  },
  {
    "title": "ERROR: logical replication subscription disabled",
    "description": "Logical replication subscription has been automatically disabled",
    "common_causes": "Repeated failures, error threshold exceeded, manual intervention, system protection",
    "resolution": "Investigate failure causes, fix underlying issues, reset error counters, re-enable subscription"
  },
  {
    "title": "ERROR: WAL sender process terminated",
    "description": "WAL sender process has terminated unexpectedly",
    "common_causes": "System resource exhaustion, process crashes, configuration errors, signal handling",
    "resolution": "Monitor system resources, investigate crashes, fix configuration, improve signal handling"
  },
  {
    "title": "WARNING: replication lag spike detected",
    "description": "Sudden spike in replication lag has been detected",
    "common_causes": "Large transaction processing, system load spike, network congestion, resource contention",
    "resolution": "Monitor transaction sizes, balance system load, optimize network, resolve resource contention"
  },
  {
    "title": "ERROR: standby server base backup failed",
    "description": "Base backup operation for standby server has failed",
    "common_causes": "Insufficient disk space, network interruption, permission issues, backup tool errors",
    "resolution": "Ensure adequate disk space, stabilize network, fix permissions, troubleshoot backup tools"
  },
  {
    "title": "ERROR: replication slot creation failed",
    "description": "Failed to create new replication slot",
    "common_causes": "Name conflicts, resource limits, permission issues, system constraints",
    "resolution": "Choose unique names, increase resource limits, grant permissions, address system constraints"
  },
  {
    "title": "WARNING: WAL archiving queue growing",
    "description": "WAL archiving queue is continuously growing",
    "common_causes": "Archive destination slow, archive command failures, high WAL generation, bottlenecks",
    "resolution": "Optimize archive destination, fix archive commands, manage WAL generation, remove bottlenecks"
  },
  {
    "title": "ERROR: logical replication table sync error",
    "description": "Error during table synchronization in logical replication",
    "common_causes": "Schema differences, data type conflicts, constraint violations, permission issues",
    "resolution": "Align schemas, resolve data type conflicts, fix constraint violations, grant proper permissions"
  },
  {
    "title": "ERROR: replication connection pool exhausted",
    "description": "All available replication connections are in use",
    "common_causes": "Too many standby servers, connection leaks, insufficient max_wal_senders, configuration limits",
    "resolution": "Increase max_wal_senders, fix connection leaks, optimize standby connections, review configuration"
  },
  {
    "title": "WARNING: standby server query cancellation",
    "description": "Queries on standby server are being cancelled frequently",
    "common_causes": "Recovery conflicts, hot standby feedback disabled, long-running queries, vacuum interference",
    "resolution": "Enable hot standby feedback, optimize query duration, coordinate with vacuum, implement retry logic"
  },
  {
    "title": "ERROR: WAL segment size mismatch",
    "description": "WAL segment size differs between primary and standby servers",
    "common_causes": "Configuration inconsistency, version differences, compilation differences, setup errors",
    "resolution": "Align WAL segment sizes, ensure version consistency, standardize compilation, fix setup"
  },
  {
    "title": "ERROR: replication origin conflict",
    "description": "Conflict detected with replication origin tracking",
    "common_causes": "Origin ID conflicts, multiple replication sources, origin corruption, setup issues",
    "resolution": "Resolve origin ID conflicts, manage replication sources, repair origin data, fix setup"
  },
  {
    "title": "WARNING: cascading replication bottleneck",
    "description": "Bottleneck detected in cascading replication chain",
    "common_causes": "Intermediate server overload, network constraints, resource limitations, configuration issues",
    "resolution": "Optimize intermediate servers, improve network capacity, allocate more resources, tune configuration"
  },
  {
    "title": "ERROR: logical replication worker crash",
    "description": "Logical replication worker process has crashed",
    "common_causes": "Memory corruption, software bugs, resource exhaustion, system instability",
    "resolution": "Investigate memory issues, update software, monitor resources, stabilize system"
  },
  {
    "title": "ERROR: standby server timeline mismatch",
    "description": "Timeline mismatch between primary and standby servers",
    "common_causes": "Improper failover, timeline divergence, recovery issues, backup restoration problems",
    "resolution": "Rebuild standby from fresh backup, align timelines, fix recovery process, proper failover procedures"
  },
  {
    "title": "WARNING: replication monitoring gap",
    "description": "Gap detected in replication monitoring data",
    "common_causes": "Monitoring system downtime, data collection failures, network issues, configuration problems",
    "resolution": "Fix monitoring system, improve data collection, resolve network issues, correct configuration"
  },
  {
    "title": "ERROR: WAL receiver startup failure",
    "description": "WAL receiver process failed to start on standby server",
    "common_causes": "Configuration errors, resource constraints, permission issues, system problems",
    "resolution": "Fix configuration, allocate resources, grant permissions, resolve system issues"
  },
  {
    "title": "ERROR: replication slot disk full",
    "description": "Disk space exhausted due to replication slot WAL retention",
    "common_causes": "Inactive slots, slow consumers, high WAL generation, insufficient disk space",
    "resolution": "Remove inactive slots, optimize consumers, manage WAL generation, increase disk space"
  },
  {
    "title": "WARNING: standby server connection flapping",
    "description": "Standby server connection is connecting and disconnecting repeatedly",
    "common_causes": "Network instability, configuration issues, resource problems, authentication failures",
    "resolution": "Stabilize network, fix configuration, resolve resource issues, fix authentication"
  },
  {
    "title": "ERROR: logical replication publication conflict",
    "description": "Conflict in logical replication publication configuration",
    "common_causes": "Overlapping publications, schema conflicts, permission issues, configuration errors",
    "resolution": "Resolve publication overlaps, fix schema conflicts, grant permissions, correct configuration"
  },
  {
    "title": "ERROR: replication user connection limit",
    "description": "Replication user has reached connection limit",
    "common_causes": "Too many concurrent connections, connection leaks, insufficient limits, configuration issues",
    "resolution": "Increase connection limits, fix connection leaks, optimize connections, adjust configuration"
  },
  {
    "title": "WARNING: WAL sender queue backup",
    "description": "WAL sender queue is backing up with pending operations",
    "common_causes": "Slow standby servers, network congestion, resource constraints, high write load",
    "resolution": "Optimize standby performance, improve network, allocate resources, manage write load"
  },
  {
    "title": "ERROR: standby server recovery hang",
    "description": "Recovery process on standby server appears to be hanging",
    "common_causes": "Lock conflicts, resource deadlocks, corrupted WAL, system issues",
    "resolution": "Resolve lock conflicts, break deadlocks, repair WAL corruption, fix system issues"
  },
  {
    "title": "ERROR: replication slot advance failed",
    "description": "Failed to advance replication slot position",
    "common_causes": "WAL not available, slot corruption, permission issues, system constraints",
    "resolution": "Ensure WAL availability, repair slot corruption, grant permissions, address constraints"
  },
  {
    "title": "WARNING: multiple replication errors",
    "description": "Multiple different replication errors occurring simultaneously",
    "common_causes": "System-wide issues, configuration problems, resource exhaustion, network failures",
    "resolution": "Investigate system health, review configuration, allocate resources, fix network issues"
  },
  {
    "title": "ERROR: logical replication constraint violation",
    "description": "Constraint violation during logical replication",
    "common_causes": "Data inconsistency, schema differences, timing issues, application conflicts",
    "resolution": "Resolve data inconsistency, align schemas, coordinate timing, fix application conflicts"
  },
  {
    "title": "ERROR: WAL streaming protocol error",
    "description": "Protocol error in WAL streaming communication",
    "common_causes": "Version incompatibility, network corruption, protocol bugs, configuration mismatch",
    "resolution": "Ensure version compatibility, fix network issues, update software, align configuration"
  },
  {
    "title": "WARNING: standby server performance degradation",
    "description": "Performance degradation detected on standby server",
    "common_causes": "Resource constraints, system load, configuration issues, hardware problems",
    "resolution": "Optimize resources, balance system load, tune configuration, address hardware issues"
  },
  {
    "title": "ERROR: replication origin session conflict",
    "description": "Conflict in replication origin session management",
    "common_causes": "Session overlap, origin conflicts, timing issues, configuration problems",
    "resolution": "Manage session overlap, resolve origin conflicts, coordinate timing, fix configuration"
  },
  {
    "title": "ERROR: standby server WAL replay error",
    "description": "Error during WAL replay on standby server",
    "common_causes": "Corrupted WAL, resource issues, system problems, configuration errors",
    "resolution": "Repair WAL corruption, allocate resources, fix system problems, correct configuration"
  },
  {
    "title": "WARNING: replication health check failure",
    "description": "Replication health check is reporting failures",
    "common_causes": "System degradation, configuration drift, monitoring issues, threshold breaches",
    "resolution": "Investigate system health, align configuration, fix monitoring, adjust thresholds"
  },
  {
    "title": "ERROR: logical replication deadlock",
    "description": "Deadlock detected in logical replication process",
    "common_causes": "Concurrent operations, lock ordering, resource contention, application design",
    "resolution": "Serialize operations, fix lock ordering, resolve contention, improve application design"
  },
  {
    "title": "ERROR: WAL sender authentication timeout",
    "description": "Authentication timeout in WAL sender connection",
    "common_causes": "Slow authentication, network delays, system load, configuration issues",
    "resolution": "Optimize authentication, improve network, balance system load, tune configuration"
  },
  {
    "title": "WARNING: standby server lag alert",
    "description": "Standby server lag has exceeded alert thresholds",
    "common_causes": "Performance issues, resource constraints, network problems, configuration limits",
    "resolution": "Improve performance, allocate resources, fix network problems, adjust configuration"
  },
  {
    "title": "ERROR: replication slot name conflict",
    "description": "Replication slot name conflicts with existing slot",
    "common_causes": "Duplicate names, naming convention issues, setup errors, migration problems",
    "resolution": "Use unique names, establish naming conventions, fix setup errors, handle migration"
  },
  {
    "title": "ERROR: logical replication subscription error",
    "description": "Error in logical replication subscription management",
    "common_causes": "Configuration errors, permission issues, resource constraints, system problems",
    "resolution": "Fix configuration, grant permissions, allocate resources, resolve system problems"
  },
  {
    "title": "WARNING: WAL archiving performance issue",
    "description": "WAL archiving performance is below expected levels",
    "common_causes": "Slow archive destination, inefficient commands, resource constraints, system load",
    "resolution": "Optimize archive destination, improve commands, allocate resources, balance system load"
  },
  {
    "title": "ERROR: standby server connection authentication failed",
    "description": "Authentication failure for standby server connection",
    "common_causes": "Wrong credentials, pg_hba.conf issues, user permissions, SSL problems",
    "resolution": "Verify credentials, fix pg_hba.conf, grant permissions, resolve SSL issues"
  },
  {
    "title": "ERROR: replication conflict resolution failed",
    "description": "Failed to resolve replication conflict automatically",
    "common_causes": "Complex conflicts, insufficient information, system constraints, configuration limits",
    "resolution": "Manual conflict resolution, provide more information, address constraints, adjust configuration"
  },
  {
    "title": "WARNING: cascading replication instability",
    "description": "Instability detected in cascading replication setup",
    "common_causes": "Network issues, resource problems, configuration inconsistency, system load",
    "resolution": "Fix network issues, resolve resource problems, standardize configuration, balance system load"
  },
  {
    "title": "ERROR: logical replication type mismatch",
    "description": "Data type mismatch in logical replication",
    "common_causes": "Schema evolution, version differences, configuration errors, migration issues",
    "resolution": "Align schemas, ensure version compatibility, fix configuration, handle migration properly"
  },
  {
    "title": "ERROR: WAL receiver connection reset",
    "description": "WAL receiver connection has been reset unexpectedly",
    "common_causes": "Network issues, server problems, resource exhaustion, configuration changes",
    "resolution": "Fix network issues, resolve server problems, allocate resources, manage configuration changes"
  },
  {
    "title": "WARNING: standby server resource exhaustion",
    "description": "Standby server is experiencing resource exhaustion",
    "common_causes": "Insufficient memory, CPU overload, disk space issues, connection limits",
    "resolution": "Increase memory, balance CPU load, expand disk space, adjust connection limits"
  },
  {
    "title": "ERROR: replication slot drop failed",
    "description": "Failed to drop replication slot",
    "common_causes": "Slot in use, permission issues, system constraints, configuration problems",
    "resolution": "Stop slot usage, grant permissions, address constraints, fix configuration"
  },
  {
    "title": "ERROR: logical replication worker limit exceeded",
    "description": "Maximum number of logical replication workers exceeded",
    "common_causes": "Too many subscriptions, resource limits, configuration constraints, system limits",
    "resolution": "Reduce subscriptions, increase resource limits, adjust configuration, address system limits"
  },
  {
    "title": "WARNING: WAL generation rate anomaly",
    "description": "Unusual pattern detected in WAL generation rate",
    "common_causes": "Application changes, workload shifts, system issues, configuration changes",
    "resolution": "Investigate application changes, analyze workload, check system health, review configuration"
  },
  {
    "title": "ERROR: standby server promotion conflict",
    "description": "Conflict during standby server promotion process",
    "common_causes": "Multiple promotion attempts, timing issues, resource conflicts, configuration problems",
    "resolution": "Coordinate promotion attempts, manage timing, resolve resource conflicts, fix configuration"
  },
  {
    "title": "ERROR: replication monitoring system failure",
    "description": "Replication monitoring system has failed",
    "common_causes": "System crashes, configuration errors, resource issues, network problems",
    "resolution": "Restart monitoring system, fix configuration, allocate resources, resolve network problems"
  },
  {
    "title": "WARNING: logical replication performance degradation",
    "description": "Performance degradation in logical replication",
    "common_causes": "Resource constraints, network issues, configuration problems, system load",
    "resolution": "Optimize resources, improve network, tune configuration, balance system load"
  },
  {
    "title": "ERROR: WAL sender process memory leak",
    "description": "Memory leak detected in WAL sender process",
    "common_causes": "Software bugs, resource management issues, system problems, configuration errors",
    "resolution": "Update software, fix resource management, resolve system problems, correct configuration"
  },
  {
    "title": "ERROR: standby server disk corruption",
    "description": "Disk corruption detected on standby server",
    "common_causes": "Hardware failure, filesystem issues, power problems, system crashes",
    "resolution": "Replace hardware, repair filesystem, fix power issues, prevent system crashes"
  },
  {
    "title": "WARNING: replication backup strategy inadequate",
    "description": "Current replication backup strategy may be inadequate",
    "common_causes": "Insufficient redundancy, single points of failure, backup gaps, recovery limitations",
    "resolution": "Improve redundancy, eliminate single points of failure, close backup gaps, enhance recovery capabilities"
  },
  {
    "title": "ERROR: logical replication sequence conflict",
    "description": "Sequence conflict in logical replication",
    "common_causes": "Sequence synchronization issues, concurrent updates, configuration problems, timing issues",
    "resolution": "Synchronize sequences, manage concurrent updates, fix configuration, coordinate timing"
  },
  {
    "title": "ERROR: replication connection encryption failure",
    "description": "Encryption failure in replication connection",
    "common_causes": "SSL/TLS issues, certificate problems, encryption configuration, protocol errors",
    "resolution": "Fix SSL/TLS configuration, resolve certificate issues, correct encryption settings, update protocols"
  },
  {
    "title": "WARNING: standby server maintenance window exceeded",
    "description": "Standby server maintenance is taking longer than expected",
    "common_causes": "Complex operations, resource constraints, unexpected issues, planning problems",
    "resolution": "Optimize operations, allocate more resources, address unexpected issues, improve planning"
  },
  {
    "title": "ERROR: WAL archiving destination unreachable",
    "description": "WAL archiving destination is unreachable",
    "common_causes": "Network connectivity, destination server down, permission issues, configuration errors",
    "resolution": "Check network connectivity, verify destination server, fix permissions, correct configuration"
  },
  {
    "title": "ERROR: replication slot consistency check failed",
    "description": "Consistency check for replication slot has failed",
    "common_causes": "Slot corruption, data inconsistency, system issues, configuration problems",
    "resolution": "Repair slot corruption, resolve data inconsistency, fix system issues, correct configuration"
  },
  {
    "title": "WARNING: logical replication subscription lag",
    "description": "Logical replication subscription is lagging behind",
    "common_causes": "Resource constraints, network issues, large transactions, system load",
    "resolution": "Optimize resources, improve network, break down transactions, balance system load"
  },
  {
    "title": "ERROR: standby server recovery target unreachable",
    "description": "Recovery target on standby server is unreachable",
    "common_causes": "WAL gaps, target specification errors, timeline issues, backup problems",
    "resolution": "Fill WAL gaps, correct target specification, resolve timeline issues, fix backup problems"
  },
  {
    "title": "ERROR: replication failover automation failure",
    "description": "Automated replication failover has failed",
    "common_causes": "Script errors, resource issues, timing problems, configuration errors",
    "resolution": "Fix automation scripts, allocate resources, coordinate timing, correct configuration"
  },
  {
    "title": "WARNING: WAL streaming bandwidth utilization high",
    "description": "WAL streaming is utilizing high network bandwidth",
    "common_causes": "High write activity, large transactions, multiple standby servers, inefficient compression",
    "resolution": "Optimize write activity, break down transactions, balance standby load, improve compression"
  },
  {
    "title": "ERROR: logical replication initial copy timeout",
    "description": "Initial copy operation in logical replication has timed out",
    "common_causes": "Large tables, slow network, resource constraints, timeout settings",
    "resolution": "Optimize for large tables, improve network speed, allocate more resources, adjust timeout settings"
  },
  {
    "title": "ERROR: standby server hot standby disabled",
    "description": "Hot standby functionality is disabled on standby server",
    "common_causes": "Configuration setting, recovery conflicts, resource issues, intentional disabling",
    "resolution": "Enable hot standby configuration, resolve recovery conflicts, allocate resources, review intentions"
  },
  {
    "title": "WARNING: replication disaster recovery test failed",
    "description": "Disaster recovery test for replication has failed",
    "common_causes": "Procedure errors, resource issues, configuration problems, system failures",
    "resolution": "Fix test procedures, allocate resources, correct configuration, resolve system failures"
  },
  {
    "title": "ERROR: replication slot WAL retention exceeded",
    "description": "Replication slot has exceeded maximum WAL retention limits",
    "common_causes": "Inactive consumers, slow replication, high WAL generation, insufficient cleanup",
    "resolution": "Activate consumers, optimize replication speed, manage WAL generation, implement cleanup procedures"
  },
  {
    "title": "WARNING: standby server checkpoint lag",
    "description": "Standby server checkpoint operations are lagging behind primary",
    "common_causes": "Resource constraints, I/O bottlenecks, configuration differences, system load",
    "resolution": "Optimize resources, resolve I/O bottlenecks, align configuration, balance system load"
  },
  {
    "title": "ERROR: logical replication conflict resolution timeout",
    "description": "Timeout occurred during logical replication conflict resolution",
    "common_causes": "Complex conflicts, resource contention, system overload, configuration limits",
    "resolution": "Simplify conflict resolution, reduce resource contention, optimize system performance, adjust limits"
  },
  {
    "title": "ERROR: WAL sender process deadlock",
    "description": "Deadlock detected in WAL sender process",
    "common_causes": "Resource competition, lock ordering issues, concurrent operations, system constraints",
    "resolution": "Resolve resource competition, fix lock ordering, serialize operations, address constraints"
  },
  {
    "title": "WARNING: replication monitoring data inconsistency",
    "description": "Inconsistency detected in replication monitoring data",
    "common_causes": "Data collection errors, timing issues, system clock drift, monitoring bugs",
    "resolution": "Fix data collection, synchronize timing, align system clocks, update monitoring software"
  },
  {
    "title": "ERROR: standby server WAL apply worker crash",
    "description": "WAL apply worker process has crashed on standby server",
    "common_causes": "Memory corruption, software bugs, resource exhaustion, system instability",
    "resolution": "Investigate memory issues, update software, monitor resources, stabilize system"
  },
  {
    "title": "ERROR: replication origin tracking corruption",
    "description": "Corruption detected in replication origin tracking data",
    "common_causes": "Storage issues, software bugs, system crashes, data corruption",
    "resolution": "Repair storage, update software, prevent system crashes, restore from backup"
  },
  {
    "title": "WARNING: logical replication schema drift",
    "description": "Schema drift detected between publisher and subscriber",
    "common_causes": "Uncoordinated DDL changes, version differences, manual modifications, migration issues",
    "resolution": "Coordinate DDL changes, ensure version alignment, avoid manual modifications, manage migrations"
  },
  {
    "title": "ERROR: WAL receiver process memory exhaustion",
    "description": "WAL receiver process has exhausted available memory",
    "common_causes": "Memory leaks, large transactions, insufficient memory allocation, system constraints",
    "resolution": "Fix memory leaks, optimize transactions, increase memory allocation, address constraints"
  },
  {
    "title": "ERROR: replication slot advance permission denied",
    "description": "Permission denied when attempting to advance replication slot",
    "common_causes": "Insufficient privileges, role restrictions, security policies, configuration errors",
    "resolution": "Grant necessary privileges, adjust role restrictions, review security policies, fix configuration"
  },
  {
    "title": "WARNING: standby server transaction log corruption",
    "description": "Transaction log corruption detected on standby server",
    "common_causes": "Storage hardware issues, filesystem corruption, power failures, system crashes",
    "resolution": "Check storage hardware, repair filesystem, ensure power stability, prevent system crashes"
  },
  {
    "title": "ERROR: logical replication large object sync failed",
    "description": "Large object synchronization failed in logical replication",
    "common_causes": "Size limitations, network timeouts, resource constraints, configuration issues",
    "resolution": "Adjust size limitations, optimize network, allocate resources, fix configuration"
  },
  {
    "title": "ERROR: replication connection pool configuration error",
    "description": "Configuration error in replication connection pool",
    "common_causes": "Invalid parameters, resource limits, configuration syntax, compatibility issues",
    "resolution": "Validate parameters, adjust resource limits, fix syntax errors, ensure compatibility"
  },
  {
    "title": "WARNING: WAL archiving compression failure",
    "description": "WAL archiving compression process has failed",
    "common_causes": "Compression tool errors, resource constraints, configuration issues, storage problems",
    "resolution": "Fix compression tools, allocate resources, correct configuration, resolve storage issues"
  },
  {
    "title": "ERROR: standby server recovery.conf missing",
    "description": "Recovery configuration file is missing on standby server",
    "common_causes": "File deletion, configuration errors, setup incomplete, migration issues",
    "resolution": "Recreate recovery configuration, fix setup process, complete migration, prevent file deletion"
  },
  {
    "title": "ERROR: logical replication subscription owner mismatch",
    "description": "Subscription owner mismatch in logical replication",
    "common_causes": "User changes, permission transfers, role modifications, security updates",
    "resolution": "Update subscription ownership, transfer permissions, modify roles, align security settings"
  },
  {
    "title": "WARNING: replication lag burst detected",
    "description": "Sudden burst in replication lag detected",
    "common_causes": "Large transaction processing, system resource spike, network congestion, maintenance activities",
    "resolution": "Optimize transaction processing, balance resource usage, improve network, coordinate maintenance"
  },
  {
    "title": "ERROR: WAL sender authentication protocol error",
    "description": "Authentication protocol error in WAL sender",
    "common_causes": "Protocol version mismatch, authentication method conflicts, configuration errors, security issues",
    "resolution": "Align protocol versions, resolve authentication conflicts, fix configuration, address security issues"
  },
  {
    "title": "ERROR: replication slot catalog corruption",
    "description": "Catalog corruption detected in replication slot",
    "common_causes": "System crashes, storage issues, software bugs, concurrent access problems",
    "resolution": "Repair catalog corruption, fix storage issues, update software, manage concurrent access"
  },
  {
    "title": "WARNING: standby server query performance degradation",
    "description": "Query performance degradation on standby server",
    "common_causes": "Resource contention, recovery interference, configuration issues, system load",
    "resolution": "Resolve resource contention, minimize recovery interference, optimize configuration, balance load"
  },
  {
    "title": "ERROR: logical replication trigger conflict",
    "description": "Trigger conflict in logical replication",
    "common_causes": "Trigger execution differences, timing issues, logic conflicts, configuration problems",
    "resolution": "Align trigger execution, coordinate timing, resolve logic conflicts, fix configuration"
  },
  {
    "title": "ERROR: replication connection handshake failure",
    "description": "Handshake failure in replication connection establishment",
    "common_causes": "Protocol mismatches, network issues, authentication problems, configuration errors",
    "resolution": "Align protocols, fix network issues, resolve authentication, correct configuration"
  },
  {
    "title": "WARNING: WAL archiving storage quota exceeded",
    "description": "Storage quota exceeded for WAL archiving",
    "common_causes": "High WAL generation, insufficient quota, retention policy issues, cleanup failures",
    "resolution": "Manage WAL generation, increase storage quota, optimize retention policies, implement cleanup"
  },
  {
    "title": "ERROR: standby server hot standby query conflict",
    "description": "Query conflict in hot standby mode",
    "common_causes": "Recovery process interference, lock conflicts, timing issues, configuration problems",
    "resolution": "Minimize recovery interference, resolve lock conflicts, coordinate timing, fix configuration"
  },
  {
    "title": "ERROR: logical replication column mapping error",
    "description": "Column mapping error in logical replication",
    "common_causes": "Schema differences, column type mismatches, mapping configuration errors, version issues",
    "resolution": "Align schemas, resolve type mismatches, fix mapping configuration, ensure version compatibility"
  },
  {
    "title": "WARNING: replication performance baseline deviation",
    "description": "Replication performance deviating from established baseline",
    "common_causes": "System changes, workload variations, configuration drift, resource constraints",
    "resolution": "Investigate system changes, analyze workload variations, correct configuration drift, optimize resources"
  },
  {
    "title": "ERROR: WAL receiver connection string invalid",
    "description": "Invalid connection string for WAL receiver",
    "common_causes": "Configuration errors, parameter syntax issues, network address problems, authentication settings",
    "resolution": "Fix configuration errors, correct parameter syntax, resolve address problems, update authentication"
  },
  {
    "title": "ERROR: replication slot physical corruption",
    "description": "Physical corruption detected in replication slot data",
    "common_causes": "Storage hardware failure, filesystem corruption, power issues, system crashes",
    "resolution": "Replace storage hardware, repair filesystem, ensure power stability, prevent crashes"
  },
  {
    "title": "WARNING: standby server backup verification failed",
    "description": "Backup verification failed on standby server",
    "common_causes": "Backup corruption, verification tool issues, configuration problems, storage issues",
    "resolution": "Repair backup corruption, fix verification tools, correct configuration, resolve storage issues"
  },
  {
    "title": "ERROR: logical replication function execution error",
    "description": "Function execution error in logical replication",
    "common_causes": "Function differences, execution context issues, permission problems, version incompatibilities",
    "resolution": "Align function definitions, fix execution context, resolve permissions, ensure version compatibility"
  },
  {
    "title": "ERROR: replication monitoring alert storm",
    "description": "Alert storm detected in replication monitoring system",
    "common_causes": "Cascading failures, threshold sensitivity, system instability, configuration issues",
    "resolution": "Address cascading failures, adjust threshold sensitivity, stabilize system, fix configuration"
  },
  {
    "title": "WARNING: WAL sender process resource starvation",
    "description": "Resource starvation detected in WAL sender process",
    "common_causes": "Resource competition, insufficient allocation, system overload, priority issues",
    "resolution": "Resolve resource competition, increase allocation, balance system load, adjust priorities"
  },
  {
    "title": "ERROR: standby server timeline recovery failure",
    "description": "Timeline recovery failure on standby server",
    "common_causes": "Timeline corruption, recovery target issues, WAL gaps, configuration errors",
    "resolution": "Repair timeline corruption, fix recovery targets, fill WAL gaps, correct configuration"
  },
  {
    "title": "ERROR: logical replication index synchronization failed",
    "description": "Index synchronization failed in logical replication",
    "common_causes": "Index definition differences, synchronization timing, resource constraints, configuration issues",
    "resolution": "Align index definitions, coordinate synchronization timing, allocate resources, fix configuration"
  },
  {
    "title": "WARNING: replication connection security vulnerability",
    "description": "Security vulnerability detected in replication connection",
    "common_causes": "Weak encryption, authentication bypasses, protocol vulnerabilities, configuration weaknesses",
    "resolution": "Strengthen encryption, fix authentication, update protocols, secure configuration"
  },
  {
    "title": "ERROR: WAL archiving network partition",
    "description": "Network partition affecting WAL archiving process",
    "common_causes": "Network connectivity loss, routing issues, firewall changes, infrastructure problems",
    "resolution": "Restore network connectivity, fix routing issues, adjust firewall rules, resolve infrastructure problems"
  },
  {
    "title": "ERROR: replication slot state inconsistency",
    "description": "State inconsistency detected in replication slot",
    "common_causes": "Concurrent modifications, system crashes, software bugs, synchronization issues",
    "resolution": "Prevent concurrent modifications, prevent system crashes, update software, fix synchronization"
  },
  {
    "title": "WARNING: standby server maintenance mode timeout",
    "description": "Standby server maintenance mode has timed out",
    "common_causes": "Long-running maintenance, resource constraints, unexpected issues, planning inadequacies",
    "resolution": "Optimize maintenance procedures, allocate more resources, address unexpected issues, improve planning"
  },
  {
    "title": "ERROR: logical replication constraint check failure",
    "description": "Constraint check failure in logical replication",
    "common_causes": "Data integrity issues, constraint differences, timing problems, application conflicts",
    "resolution": "Resolve data integrity issues, align constraints, coordinate timing, fix application conflicts"
  },
  {
    "title": "ERROR: replication failback process failure",
    "description": "Replication failback process has failed",
    "common_causes": "Synchronization issues, data conflicts, configuration problems, timing coordination",
    "resolution": "Resolve synchronization issues, fix data conflicts, correct configuration, coordinate timing"
  },
  {
    "title": "WARNING: WAL streaming compression inefficiency",
    "description": "WAL streaming compression showing poor efficiency",
    "common_causes": "Compression algorithm issues, data characteristics, configuration problems, resource constraints",
    "resolution": "Optimize compression algorithms, analyze data characteristics, fix configuration, allocate resources"
  },
  {
    "title": "ERROR: standby server recovery signal handling error",
    "description": "Signal handling error during standby server recovery",
    "common_causes": "Signal processing bugs, system issues, configuration errors, timing problems",
    "resolution": "Fix signal processing, resolve system issues, correct configuration, coordinate timing"
  },
  {
    "title": "ERROR: logical replication partition sync error",
    "description": "Partition synchronization error in logical replication",
    "common_causes": "Partition definition differences, synchronization complexity, resource issues, configuration problems",
    "resolution": "Align partition definitions, simplify synchronization, allocate resources, fix configuration"
  },
  {
    "title": "WARNING: replication load balancing inefficiency",
    "description": "Inefficiency detected in replication load balancing",
    "common_causes": "Uneven load distribution, algorithm issues, resource imbalances, configuration problems",
    "resolution": "Improve load distribution, optimize algorithms, balance resources, fix configuration"
  },
  {
    "title": "ERROR: WAL receiver process signal corruption",
    "description": "Signal corruption in WAL receiver process",
    "common_causes": "System instability, signal handling bugs, hardware issues, software corruption",
    "resolution": "Stabilize system, fix signal handling, address hardware issues, repair software corruption"
  },
  {
    "title": "ERROR: replication slot cleanup automation failure",
    "description": "Automated replication slot cleanup has failed",
    "common_causes": "Script errors, permission issues, resource constraints, configuration problems",
    "resolution": "Fix automation scripts, resolve permission issues, allocate resources, correct configuration"
  },
  {
    "title": "WARNING: standby server log shipping delay",
    "description": "Log shipping delay detected on standby server",
    "common_causes": "Network latency, processing delays, resource constraints, configuration issues",
    "resolution": "Optimize network performance, reduce processing delays, allocate resources, fix configuration"
  },
  {
    "title": "ERROR: logical replication view synchronization failed",
    "description": "View synchronization failed in logical replication",
    "common_causes": "View definition differences, dependency issues, permission problems, configuration errors",
    "resolution": "Align view definitions, resolve dependencies, fix permissions, correct configuration"
  },
  {
    "title": "ERROR: replication connection rate limiting",
    "description": "Connection rate limiting affecting replication",
    "common_causes": "Rate limit configuration, connection frequency, resource protection, system policies",
    "resolution": "Adjust rate limits, optimize connection frequency, balance resource protection, review policies"
  },
  {
    "title": "WARNING: WAL archiving retention policy violation",
    "description": "WAL archiving retention policy violation detected",
    "common_causes": "Policy configuration errors, cleanup failures, storage constraints, compliance issues",
    "resolution": "Fix policy configuration, implement proper cleanup, address storage constraints, ensure compliance"
  },
  {
    "title": "ERROR: standby server checkpoint synchronization error",
    "description": "Checkpoint synchronization error on standby server",
    "common_causes": "Timing coordination issues, resource conflicts, configuration differences, system load",
    "resolution": "Coordinate timing, resolve resource conflicts, align configuration, balance system load"
  },
  {
    "title": "ERROR: logical replication sequence synchronization failed",
    "description": "Sequence synchronization failed in logical replication",
    "common_causes": "Sequence value conflicts, synchronization timing, configuration issues, concurrent access",
    "resolution": "Resolve sequence conflicts, coordinate synchronization, fix configuration, manage concurrent access"
  },
  {
    "title": "WARNING: replication disaster recovery plan outdated",
    "description": "Replication disaster recovery plan is outdated",
    "common_causes": "Plan maintenance neglect, system changes, configuration drift, procedure evolution",
    "resolution": "Update disaster recovery plan, account for system changes, align with current configuration, evolve procedures"
  },
  {
    "title": "ERROR: WAL sender process priority inversion",
    "description": "Priority inversion detected in WAL sender process",
    "common_causes": "Process scheduling issues, resource contention, system load, priority configuration",
    "resolution": "Fix process scheduling, resolve resource contention, balance system load, adjust priority configuration"
  },
  {
    "title": "ERROR: replication slot vacuum interference",
    "description": "Vacuum operations interfering with replication slot",
    "common_causes": "Vacuum timing conflicts, slot advancement issues, resource competition, configuration problems",
    "resolution": "Coordinate vacuum timing, ensure slot advancement, resolve resource competition, fix configuration"
  },
  {
    "title": "WARNING: standby server storage fragmentation",
    "description": "Storage fragmentation detected on standby server",
    "common_causes": "File system fragmentation, storage allocation patterns, maintenance neglect, system aging",
    "resolution": "Defragment storage, optimize allocation patterns, implement regular maintenance, manage system aging"
  },
  {
    "title": "ERROR: logical replication custom type sync error",
    "description": "Custom data type synchronization error in logical replication",
    "common_causes": "Type definition differences, serialization issues, version incompatibilities, configuration errors",
    "resolution": "Align type definitions, fix serialization, ensure version compatibility, correct configuration"
  },
  {
    "title": "ERROR: replication monitoring threshold calibration error",
    "description": "Error in replication monitoring threshold calibration",
    "common_causes": "Calibration algorithm issues, baseline drift, system changes, configuration errors",
    "resolution": "Fix calibration algorithms, address baseline drift, account for system changes, correct configuration"
  },
  {
    "title": "WARNING: WAL receiver process thread starvation",
    "description": "Thread starvation detected in WAL receiver process",
    "common_causes": "Thread pool exhaustion, resource competition, system overload, configuration limits",
    "resolution": "Expand thread pool, resolve resource competition, balance system load, adjust configuration limits"
  },
  {
    "title": "ERROR: standby server recovery checkpoint corruption",
    "description": "Recovery checkpoint corruption on standby server",
    "common_causes": "Storage corruption, system crashes, software bugs, hardware failures",
    "resolution": "Repair storage corruption, prevent system crashes, update software, replace hardware"
  },
  {
    "title": "ERROR: logical replication extension compatibility issue",
    "description": "Extension compatibility issue in logical replication",
    "common_causes": "Extension version differences, compatibility matrix issues, configuration conflicts, dependency problems",
    "resolution": "Align extension versions, resolve compatibility issues, fix configuration conflicts, manage dependencies"
  },
  {
    "title": "WARNING: replication connection pool leak",
    "description": "Connection pool leak detected in replication system",
    "common_causes": "Connection cleanup failures, resource management bugs, exception handling issues, configuration problems",
    "resolution": "Fix connection cleanup, resolve resource management bugs, improve exception handling, correct configuration"
  },
  {
    "title": "ERROR: WAL archiving parallel processing failure",
    "description": "Parallel processing failure in WAL archiving",
    "common_causes": "Synchronization issues, resource conflicts, configuration errors, system limitations",
    "resolution": "Fix synchronization, resolve resource conflicts, correct configuration, address system limitations"
  },
  {
    "title": "ERROR: replication slot LSN tracking error",
    "description": "LSN tracking error in replication slot",
    "common_causes": "LSN calculation bugs, tracking corruption, system issues, software errors",
    "resolution": "Fix LSN calculation, repair tracking corruption, resolve system issues, update software"
  },
  {
    "title": "WARNING: standby server memory pressure",
    "description": "Memory pressure detected on standby server",
    "common_causes": "Insufficient memory allocation, memory leaks, large transactions, system load",
    "resolution": "Increase memory allocation, fix memory leaks, optimize transactions, balance system load"
  },
  {
    "title": "ERROR: logical replication domain constraint violation",
    "description": "Domain constraint violation in logical replication",
    "common_causes": "Domain definition differences, data validation issues, constraint conflicts, configuration errors",
    "resolution": "Align domain definitions, fix data validation, resolve constraint conflicts, correct configuration"
  },
  {
    "title": "ERROR: replication failover coordination timeout",
    "description": "Timeout during replication failover coordination",
    "common_causes": "Coordination complexity, network delays, resource constraints, configuration limits",
    "resolution": "Simplify coordination, optimize network performance, allocate resources, adjust configuration limits"
  },
  {
    "title": "WARNING: WAL streaming protocol version negotiation failure",
    "description": "Protocol version negotiation failure in WAL streaming",
    "common_causes": "Version incompatibilities, negotiation algorithm issues, configuration mismatches, software bugs",
    "resolution": "Ensure version compatibility, fix negotiation algorithms, align configuration, update software"
  },
  {
    "title": "ERROR: standby server recovery progress stall",
    "description": "Recovery progress stalled on standby server",
    "common_causes": "Resource bottlenecks, lock conflicts, system issues, configuration problems",
    "resolution": "Remove resource bottlenecks, resolve lock conflicts, fix system issues, correct configuration"
  },
  {
    "title": "ERROR: logical replication rule synchronization failed",
    "description": "Rule synchronization failed in logical replication",
    "common_causes": "Rule definition differences, execution context issues, permission problems, configuration errors",
    "resolution": "Align rule definitions, fix execution context, resolve permissions, correct configuration"
  },
  {
    "title": "WARNING: replication performance regression detected",
    "description": "Performance regression detected in replication system",
    "common_causes": "System changes, configuration drift, resource degradation, software updates",
    "resolution": "Investigate system changes, correct configuration drift, address resource degradation, validate software updates"
  },
  {
    "title": "ERROR: WAL receiver process exception handling failure",
    "description": "Exception handling failure in WAL receiver process",
    "common_causes": "Exception handling bugs, error propagation issues, system instability, software defects",
    "resolution": "Fix exception handling, improve error propagation, stabilize system, address software defects"
  },
  {
    "title": "ERROR: replication slot backup consistency check failed",
    "description": "Backup consistency check failed for replication slot",
    "common_causes": "Backup corruption, consistency algorithm issues, timing problems, storage issues",
    "resolution": "Repair backup corruption, fix consistency algorithms, coordinate timing, resolve storage issues"
  },
  {
    "title": "WARNING: standby server transaction isolation conflict",
    "description": "Transaction isolation conflict on standby server",
    "common_causes": "Isolation level conflicts, concurrent access, recovery interference, configuration issues",
    "resolution": "Resolve isolation conflicts, manage concurrent access, minimize recovery interference, fix configuration"
  },
  {
    "title": "ERROR: logical replication aggregate function sync error",
    "description": "Aggregate function synchronization error in logical replication",
    "common_causes": "Function definition differences, execution context issues, state management problems, configuration errors",
    "resolution": "Align function definitions, fix execution context, resolve state management, correct configuration"
  },
  {
    "title": "ERROR: replication connection multiplexing failure",
    "description": "Connection multiplexing failure in replication system",
    "common_causes": "Multiplexing algorithm issues, resource constraints, configuration errors, system limitations",
    "resolution": "Fix multiplexing algorithms, allocate resources, correct configuration, address system limitations"
  },
  {
    "title": "WARNING: WAL archiving bandwidth throttling",
    "description": "Bandwidth throttling affecting WAL archiving performance",
    "common_causes": "Network bandwidth limits, throttling configuration, traffic shaping, resource competition",
    "resolution": "Adjust bandwidth limits, optimize throttling configuration, manage traffic shaping, resolve resource competition"
  },
  {
    "title": "ERROR: standby server recovery target validation failed",
    "description": "Recovery target validation failed on standby server",
    "common_causes": "Target specification errors, validation logic issues, timeline problems, configuration errors",
    "resolution": "Fix target specification, correct validation logic, resolve timeline problems, fix configuration"
  },
  {
    "title": "ERROR: logical replication operator synchronization failed",
    "description": "Operator synchronization failed in logical replication",
    "common_causes": "Operator definition differences, execution context issues, permission problems, configuration errors",
    "resolution": "Align operator definitions, fix execution context, resolve permissions, correct configuration"
  },
  {
    "title": "WARNING: replication system capacity planning alert",
    "description": "Capacity planning alert for replication system",
    "common_causes": "Growth projections, resource utilization trends, performance degradation, scalability concerns",
    "resolution": "Review growth projections, analyze utilization trends, address performance issues, plan for scalability"
  },
  {
    "title": "ERROR: WAL sender process resource quota exceeded",
    "description": "Resource quota exceeded in WAL sender process",
    "common_causes": "Resource consumption growth, quota configuration, system limits, usage patterns",
    "resolution": "Optimize resource consumption, adjust quota configuration, address system limits, analyze usage patterns"
  },
  {
    "title": "ERROR: replication slot recovery point corruption",
    "description": "Recovery point corruption in replication slot",
    "common_causes": "Storage corruption, system crashes, software bugs, hardware failures",
    "resolution": "Repair storage corruption, prevent system crashes, update software, replace hardware"
  },
  {
    "title": "WARNING: standby server log rotation interference",
    "description": "Log rotation interfering with standby server operations",
    "common_causes": "Rotation timing conflicts, file locking issues, resource competition, configuration problems",
    "resolution": "Coordinate rotation timing, resolve file locking, manage resource competition, fix configuration"
  },
  {
    "title": "ERROR: logical replication collation synchronization failed",
    "description": "Collation synchronization failed in logical replication",
    "common_causes": "Collation differences, locale issues, character encoding problems, configuration mismatches",
    "resolution": "Align collations, resolve locale issues, fix character encoding, match configuration"
  },
  {
    "title": "ERROR: replication monitoring data retention violation",
    "description": "Data retention violation in replication monitoring",
    "common_causes": "Retention policy errors, cleanup failures, storage constraints, compliance issues",
    "resolution": "Fix retention policies, implement proper cleanup, address storage constraints, ensure compliance"
  },
  {
    "title": "WARNING: WAL receiver process scheduling anomaly",
    "description": "Scheduling anomaly detected in WAL receiver process",
    "common_causes": "Scheduler issues, priority conflicts, resource competition, system load",
    "resolution": "Fix scheduler issues, resolve priority conflicts, manage resource competition, balance system load"
  },
  {
    "title": "ERROR: standby server recovery conflict resolution timeout",
    "description": "Recovery conflict resolution timeout on standby server",
    "common_causes": "Complex conflicts, resource contention, system overload, configuration limits",
    "resolution": "Simplify conflict resolution, reduce resource contention, optimize system performance, adjust limits"
  },
  {
    "title": "ERROR: logical replication cast synchronization failed",
    "description": "Cast synchronization failed in logical replication",
    "common_causes": "Cast definition differences, type conversion issues, compatibility problems, configuration errors",
    "resolution": "Align cast definitions, fix type conversions, resolve compatibility issues, correct configuration"
  },
  {
    "title": "WARNING: replication connection security audit failure",
    "description": "Security audit failure for replication connections",
    "common_causes": "Audit configuration errors, security policy violations, compliance issues, monitoring failures",
    "resolution": "Fix audit configuration, address policy violations, ensure compliance, improve monitoring"
  },
  {
    "title": "ERROR: WAL archiving metadata corruption",
    "description": "Metadata corruption in WAL archiving system",
    "common_causes": "Storage issues, software bugs, system crashes, concurrent access problems",
    "resolution": "Repair storage issues, update software, prevent system crashes, manage concurrent access"
  },
  {
    "title": "ERROR: replication slot transaction boundary error",
    "description": "Transaction boundary error in replication slot",
    "common_causes": "Boundary calculation issues, transaction tracking problems, system issues, software bugs",
    "resolution": "Fix boundary calculations, resolve tracking problems, address system issues, update software"
  },
  {
    "title": "WARNING: standby server backup window violation",
    "description": "Backup window violation on standby server",
    "common_causes": "Backup duration exceeding window, resource constraints, system load, configuration issues",
    "resolution": "Optimize backup duration, allocate resources, balance system load, adjust configuration"
  },
  {
    "title": "ERROR: logical replication language synchronization failed",
    "description": "Language synchronization failed in logical replication",
    "common_causes": "Language definition differences, handler issues, permission problems, configuration errors",
    "resolution": "Align language definitions, fix handler issues, resolve permissions, correct configuration"
  },
  {
    "title": "ERROR: replication failover split-brain detection",
    "description": "Split-brain condition detected during replication failover",
    "common_causes": "Network partitioning, coordination failures, timing issues, configuration problems",
    "resolution": "Resolve network partitioning, fix coordination, manage timing, correct configuration"
  },
  {
    "title": "WARNING: WAL streaming flow control inefficiency",
    "description": "Flow control inefficiency in WAL streaming",
    "common_causes": "Flow control algorithm issues, network characteristics, buffer management, configuration problems",
    "resolution": "Optimize flow control algorithms, adapt to network characteristics, improve buffer management, fix configuration"
  },
  {
    "title": "ERROR: standby server recovery timeline validation error",
    "description": "Recovery timeline validation error on standby server",
    "common_causes": "Timeline corruption, validation logic errors, recovery target issues, configuration problems",
    "resolution": "Repair timeline corruption, fix validation logic, resolve recovery targets, correct configuration"
  },
  {
    "title": "ERROR: logical replication conversion synchronization failed",
    "description": "Conversion synchronization failed in logical replication",
    "common_causes": "Conversion definition differences, execution issues, compatibility problems, configuration errors",
    "resolution": "Align conversion definitions, fix execution issues, resolve compatibility, correct configuration"
  },
  {
    "title": "WARNING: replication system health degradation",
    "description": "Overall health degradation detected in replication system",
    "common_causes": "Multiple component issues, system aging, resource degradation, maintenance neglect",
    "resolution": "Address component issues, manage system aging, improve resource allocation, implement regular maintenance"
  },
  {
    "title": "ERROR: WAL receiver process state machine corruption",
    "description": "State machine corruption in WAL receiver process",
    "common_causes": "State transition errors, software bugs, system instability, concurrent access issues",
    "resolution": "Fix state transitions, update software, stabilize system, manage concurrent access"
  },
  {
    "title": "ERROR: replication slot consistency validation timeout",
    "description": "Consistency validation timeout for replication slot",
    "common_causes": "Validation complexity, resource constraints, system load, configuration limits",
    "resolution": "Optimize validation process, allocate resources, balance system load, adjust configuration limits"
  },
  {
    "title": "WARNING: standby server maintenance automation failure",
    "description": "Maintenance automation failure on standby server",
    "common_causes": "Automation script errors, resource issues, configuration problems, system changes",
    "resolution": "Fix automation scripts, allocate resources, correct configuration, adapt to system changes"
  },
  {
    "title": "ERROR: logical replication tablespace synchronization failed",
    "description": "Tablespace synchronization failed in logical replication",
    "common_causes": "Tablespace configuration differences, path issues, permission problems, storage constraints",
    "resolution": "Align tablespace configuration, fix path issues, resolve permissions, address storage constraints"
  },
  {
    "title": "ERROR: replication connection circuit breaker activation",
    "description": "Circuit breaker activated for replication connection",
    "common_causes": "Repeated connection failures, error threshold exceeded, system protection, configuration limits",
    "resolution": "Address connection failures, adjust error thresholds, review system protection, modify configuration"
  },
  {
    "title": "WARNING: WAL archiving disaster recovery readiness issue",
    "description": "Disaster recovery readiness issue with WAL archiving",
    "common_causes": "Archive accessibility, recovery procedure gaps, testing inadequacies, configuration drift",
    "resolution": "Ensure archive accessibility, close procedure gaps, improve testing, prevent configuration drift"
  },
  {
    "title": "ERROR: standby server recovery parameter validation failed",
    "description": "Recovery parameter validation failed on standby server",
    "common_causes": "Parameter syntax errors, value range issues, compatibility problems, configuration mistakes",
    "resolution": "Fix parameter syntax, adjust value ranges, resolve compatibility, correct configuration"
  },
  {
    "title": "ERROR: logical replication schema evolution conflict",
    "description": "Schema evolution conflict in logical replication",
    "common_causes": "Incompatible schema changes, evolution timing, dependency issues, configuration problems",
    "resolution": "Manage schema changes compatibility, coordinate evolution timing, resolve dependencies, fix configuration"
  },
  {
    "title": "WARNING: replication system observability gap",
    "description": "Observability gap detected in replication system",
    "common_causes": "Monitoring coverage gaps, instrumentation issues, data collection problems, visibility limitations",
    "resolution": "Close monitoring gaps, fix instrumentation, improve data collection, enhance visibility"
  },
  {
    "title": "ERROR: WAL sender process memory fragmentation",
    "description": "Memory fragmentation in WAL sender process",
    "common_causes": "Memory allocation patterns, fragmentation accumulation, system aging, resource management issues",
    "resolution": "Optimize allocation patterns, address fragmentation, manage system aging, improve resource management"
  },
  {
    "title": "ERROR: replication slot archival process failure",
    "description": "Archival process failure for replication slot",
    "common_causes": "Archival configuration errors, storage issues, permission problems, system constraints",
    "resolution": "Fix archival configuration, resolve storage issues, grant permissions, address system constraints"
  },
  {
    "title": "WARNING: standby server query workload imbalance",
    "description": "Query workload imbalance detected on standby server",
    "common_causes": "Load distribution issues, query routing problems, resource allocation, configuration imbalances",
    "resolution": "Improve load distribution, fix query routing, optimize resource allocation, balance configuration"
  },
  {
    "title": "ERROR: logical replication access method synchronization failed",
    "description": "Access method synchronization failed in logical replication",
    "common_causes": "Access method differences, handler issues, compatibility problems, configuration errors",
    "resolution": "Align access methods, fix handler issues, resolve compatibility, correct configuration"
  },
  {
    "title": "ERROR: replication monitoring false positive alert",
    "description": "False positive alert in replication monitoring system",
    "common_causes": "Threshold sensitivity, algorithm issues, data interpretation problems, configuration errors",
    "resolution": "Adjust threshold sensitivity, fix algorithms, improve data interpretation, correct configuration"
  },
  {
    "title": "WARNING: WAL receiver process performance anomaly",
    "description": "Performance anomaly detected in WAL receiver process",
    "common_causes": "Resource bottlenecks, algorithm inefficiencies, system issues, configuration problems",
    "resolution": "Remove resource bottlenecks, optimize algorithms, fix system issues, correct configuration"
  },
  {
    "title": "ERROR: standby server recovery consistency point error",
    "description": "Recovery consistency point error on standby server",
    "common_causes": "Consistency calculation errors, recovery logic issues, system problems, configuration mistakes",
    "resolution": "Fix consistency calculations, correct recovery logic, resolve system problems, fix configuration"
  },
  {
    "title": "ERROR: logical replication foreign data wrapper sync failed",
    "description": "Foreign data wrapper synchronization failed in logical replication",
    "common_causes": "Wrapper definition differences, connection issues, permission problems, configuration errors",
    "resolution": "Align wrapper definitions, fix connection issues, resolve permissions, correct configuration"
  },
  {
    "title": "WARNING: replication system technical debt accumulation",
    "description": "Technical debt accumulation detected in replication system",
    "common_causes": "Deferred maintenance, quick fixes, configuration drift, system evolution",
    "resolution": "Address deferred maintenance, replace quick fixes, prevent configuration drift, manage system evolution"
  },
  {
    "title": "ERROR: WAL archiving compression ratio degradation",
    "description": "Compression ratio degradation in WAL archiving",
    "common_causes": "Data characteristics changes, compression algorithm issues, configuration problems, system changes",
    "resolution": "Analyze data characteristics, optimize compression algorithms, fix configuration, adapt to system changes"
  },
  {
    "title": "ERROR: replication slot transaction log overflow",
    "description": "Transaction log overflow in replication slot",
    "common_causes": "High transaction volume, insufficient log space, retention issues, cleanup failures",
    "resolution": "Manage transaction volume, increase log space, optimize retention, implement proper cleanup"
  },
  {
    "title": "WARNING: standby server recovery progress monitoring gap",
    "description": "Recovery progress monitoring gap on standby server",
    "common_causes": "Monitoring configuration issues, data collection gaps, instrumentation problems, system issues",
    "resolution": "Fix monitoring configuration, close data collection gaps, resolve instrumentation, address system issues"
  },
  {
    "title": "ERROR: logical replication event trigger synchronization failed",
    "description": "Event trigger synchronization failed in logical replication",
    "common_causes": "Trigger definition differences, event handling issues, permission problems, configuration errors",
    "resolution": "Align trigger definitions, fix event handling, resolve permissions, correct configuration"
  },
  {
    "title": "ERROR: replication connection adaptive throttling failure",
    "description": "Adaptive throttling failure in replication connection",
    "common_causes": "Throttling algorithm issues, adaptation logic problems, system characteristics, configuration errors",
    "resolution": "Fix throttling algorithms, correct adaptation logic, account for system characteristics, fix configuration"
  },
  {
    "title": "WARNING: WAL streaming error recovery inefficiency",
    "description": "Error recovery inefficiency in WAL streaming",
    "common_causes": "Recovery algorithm issues, error handling problems, system characteristics, configuration limitations",
    "resolution": "Optimize recovery algorithms, improve error handling, adapt to system characteristics, adjust configuration"
  },
  {
    "title": "ERROR: standby server recovery lock timeout",
    "description": "Recovery lock timeout on standby server",
    "common_causes": "Lock contention, timeout configuration, resource competition, system load",
    "resolution": "Resolve lock contention, adjust timeout configuration, manage resource competition, balance system load"
  },
  {
    "title": "ERROR: logical replication statistics synchronization failed",
    "description": "Statistics synchronization failed in logical replication",
    "common_causes": "Statistics definition differences, collection issues, permission problems, configuration errors",
    "resolution": "Align statistics definitions, fix collection issues, resolve permissions, correct configuration"
  },
  {
    "title": "WARNING: replication system future-proofing concern",
    "description": "Future-proofing concern identified in replication system",
    "common_causes": "Technology evolution, scalability limitations, architectural constraints, maintenance challenges",
    "resolution": "Plan for technology evolution, address scalability limitations, resolve architectural constraints, improve maintainability"
  }
];