// Auto-generated from memory-resources.json
window.memory_resources = [
  {
    "title": "ERROR: out of memory",
    "description": "PostgreSQL processes have exhausted available memory while executing queries, causing operations to fail and potentially making the system unresponsive.",
    "common_causes": "work_mem set too high for concurrent queries, memory leaks in extensions or custom functions, insufficient system RAM, too many concurrent connections consuming memory.",
    "resolution": "- Reduce work_mem setting: `SET work_mem = '64MB';` or adjust in postgresql.conf.\\n- Limit concurrent connections using max_connections.\\n- Implement connection pooling with PgBouncer or pgpool-II.\\n- Monitor memory usage: `SELECT * FROM pg_stat_activity;`.\\n- Increase system RAM or optimize query complexity."
  },
  {
    "title": "WARNING: High memory usage detected in backend process 1",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 1)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 1",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 1)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 2",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 2)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 2",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 2)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 3",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 3)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 3",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 3)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 4",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 4)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 4",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 4)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 5",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 5)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 5",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 5)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 6",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 6)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 6",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 6)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 7",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 7)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 7",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 7)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 8",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 8)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 8",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 8)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 9",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 9)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 9",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 9)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 10",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 10)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 10",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 10)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 11",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 11)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 11",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 11)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 12",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 12)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 12",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 12)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 13",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 13)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 13",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 13)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 14",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 14)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 14",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 14)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 15",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 15)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 15",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 15)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 16",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 16)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 16",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 16)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 17",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 17)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 17",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 17)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 18",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 18)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 18",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 18)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 19",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 19)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 19",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 19)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 20",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 20)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 20",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 20)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 21",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 21)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 21",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 21)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 22",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 22)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 22",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 22)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 23",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 23)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 23",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 23)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 24",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 24)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 24",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 24)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 25",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 25)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 25",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 25)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 26",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 26)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 26",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 26)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 27",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 27)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 27",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 27)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 28",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 28)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 28",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 28)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 29",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 29)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 29",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 29)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 30",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 30)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 30",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 30)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 31",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 31)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 31",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 31)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 32",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 32)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 32",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 32)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 33",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 33)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 33",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 33)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 34",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 34)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 34",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 34)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 35",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 35)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 35",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 35)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 36",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 36)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 36",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 36)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 37",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 37)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 37",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 37)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 38",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 38)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 38",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 38)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 39",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 39)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 39",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 39)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 40",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 40)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 40",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 40)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 41",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 41)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 41",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 41)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 42",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 42)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 42",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 42)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 43",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 43)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 43",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 43)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 44",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 44)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 44",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 44)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 45",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 45)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 45",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 45)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 46",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 46)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 46",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 46)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 47",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 47)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 47",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 47)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 48",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 48)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 48",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 48)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 49",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 49)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 49",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 49)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 50",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 50)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 50",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 50)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 51",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 51)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 51",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 51)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 52",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 52)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 52",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 52)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 53",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 53)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 53",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 53)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 54",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 54)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 54",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 54)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 55",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 55)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 55",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 55)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 56",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 56)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 56",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 56)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 57",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 57)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 57",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 57)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 58",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 58)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 58",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 58)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 59",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 59)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 59",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 59)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 60",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 60)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 60",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 60)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 61",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 61)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 61",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 61)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 62",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 62)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 62",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 62)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 63",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 63)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 63",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 63)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 64",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 64)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 64",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 64)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 65",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 65)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 65",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 65)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 66",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 66)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 66",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 66)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 67",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 67)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 67",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 67)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 68",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 68)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 68",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 68)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 69",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 69)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 69",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 69)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 70",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 70)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 70",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 70)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 71",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 71)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 71",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 71)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 72",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 72)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 72",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 72)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 73",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 73)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 73",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 73)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 74",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 74)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 74",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 74)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 75",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 75)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 75",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 75)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 76",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 76)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 76",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 76)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 77",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 77)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 77",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 77)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 78",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 78)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 78",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 78)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 79",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 79)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 79",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 79)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 80",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 80)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 80",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 80)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 81",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 81)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 81",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 81)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 82",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 82)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 82",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 82)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 83",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 83)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 83",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 83)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 84",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 84)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 84",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 84)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 85",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 85)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 85",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 85)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 86",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 86)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 86",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 86)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 87",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 87)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 87",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 87)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 88",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 88)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 88",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 88)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 89",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 89)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 89",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 89)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 90",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 90)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 90",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 90)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 91",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 91)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 91",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 91)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 92",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 92)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 92",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 92)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 93",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 93)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 93",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 93)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 94",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 94)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 94",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 94)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 95",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 95)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 95",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 95)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 96",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 96)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 96",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 96)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 97",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 97)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 97",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 97)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 98",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 98)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 98",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 98)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 99",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 99)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: Shared memory allocation failure 99",
    "description": "Failed to allocate required shared memory segment for database operations (Variation 99)",
    "common_causes": "System memory limits, shared memory exhaustion, kernel parameter restrictions, competing processes",
    "resolution": "Increase system memory limits, optimize shared memory usage, adjust kernel parameters, reduce competing processes"
  },
  {
    "title": "WARNING: High memory usage detected in backend process 100",
    "description": "Backend process consuming excessive memory potentially causing system instability (Variation 100)",
    "common_causes": "Memory leaks, large result sets, inefficient memory allocation, resource exhaustion",
    "resolution": "Investigate memory leaks, optimize result set size, improve memory allocation, monitor resource usage"
  },
  {
    "title": "ERROR: could not allocate memory for query execution",
    "description": "Query execution failed due to insufficient memory allocation for processing large datasets or complex operations",
    "common_causes": "Large result sets, complex joins, insufficient work_mem, memory fragmentation",
    "resolution": "Increase work_mem, optimize queries, add more RAM, use LIMIT clauses"
  },
  {
    "title": "FATAL: could not create shared memory segment",
    "description": "PostgreSQL failed to create required shared memory segment during startup or operation",
    "common_causes": "System memory limits, kernel parameters, competing processes, insufficient privileges",
    "resolution": "Adjust kernel.shmmax, increase system memory, check ulimits, restart PostgreSQL"
  },
  {
    "title": "WARNING: temporary file size exceeds temp_file_limit",
    "description": "Temporary files created during query execution exceeded the configured limit",
    "common_causes": "Large sorts, hash joins, work_mem too small, complex queries",
    "resolution": "Increase temp_file_limit, optimize work_mem, improve query efficiency"
  },
  {
    "title": "ERROR: out of shared memory",
    "description": "Shared memory pool exhausted, preventing new connections or operations",
    "common_causes": "Too many connections, large shared_buffers, memory leaks, insufficient shared memory",
    "resolution": "Increase shared_buffers, reduce max_connections, restart PostgreSQL, check memory leaks"
  },
  {
    "title": "ERROR: could not resize shared memory segment",
    "description": "Failed to resize shared memory segment during dynamic memory operations",
    "common_causes": "Memory fragmentation, system limits, competing processes, insufficient memory",
    "resolution": "Restart PostgreSQL, increase system memory, optimize memory usage, check kernel limits"
  },
  {
    "title": "WARNING: hash table memory usage exceeded",
    "description": "Hash table operations consumed more memory than expected during query execution",
    "common_causes": "Large hash joins, underestimated row counts, insufficient work_mem",
    "resolution": "Increase work_mem, update table statistics, optimize join conditions"
  },
  {
    "title": "ERROR: could not allocate memory for WAL buffer",
    "description": "Failed to allocate memory for Write-Ahead Logging buffer operations",
    "common_causes": "Large wal_buffers setting, memory pressure, system limits",
    "resolution": "Reduce wal_buffers, increase system memory, optimize memory allocation"
  },
  {
    "title": "FATAL: could not attach to shared memory segment",
    "description": "Process failed to attach to existing shared memory segment",
    "common_causes": "Permission issues, memory corruption, system limits, PostgreSQL restart needed",
    "resolution": "Check permissions, restart PostgreSQL, verify system configuration"
  },
  {
    "title": "ERROR: memory allocation failed for sort operation",
    "description": "Sort operation failed due to insufficient memory allocation",
    "common_causes": "Large datasets, insufficient work_mem, memory fragmentation",
    "resolution": "Increase work_mem, optimize sort operations, add indexes, use LIMIT"
  },
  {
    "title": "WARNING: connection memory usage high",
    "description": "Individual connection consuming excessive memory resources",
    "common_causes": "Large queries, memory leaks, inefficient operations, connection pooling issues",
    "resolution": "Optimize queries, implement connection pooling, monitor memory usage, restart connections"
  },
  {
    "title": "ERROR: could not allocate memory for index build",
    "description": "Index creation failed due to insufficient memory allocation",
    "common_causes": "Large tables, insufficient maintenance_work_mem, memory pressure",
    "resolution": "Increase maintenance_work_mem, create indexes during low activity, optimize memory"
  },
  {
    "title": "FATAL: shared memory segment corrupted",
    "description": "Shared memory segment corruption detected, requiring immediate attention",
    "common_causes": "Hardware issues, system crashes, memory corruption, software bugs",
    "resolution": "Restart PostgreSQL, check hardware, verify system integrity, restore from backup"
  },
  {
    "title": "ERROR: vacuum memory allocation failed",
    "description": "VACUUM operation failed due to insufficient memory allocation",
    "common_causes": "Large tables, insufficient maintenance_work_mem, memory pressure",
    "resolution": "Increase maintenance_work_mem, schedule vacuum during low activity, optimize memory"
  },
  {
    "title": "WARNING: buffer pool memory exhausted",
    "description": "Buffer pool memory exhausted, affecting database performance",
    "common_causes": "High concurrent access, large shared_buffers, memory pressure",
    "resolution": "Optimize shared_buffers, increase system memory, monitor buffer usage"
  },
  {
    "title": "ERROR: could not allocate memory for prepared statement",
    "description": "Prepared statement execution failed due to memory allocation issues",
    "common_causes": "Complex queries, memory leaks, insufficient memory, too many prepared statements",
    "resolution": "Optimize queries, deallocate unused statements, increase memory, monitor usage"
  },
  {
    "title": "FATAL: could not map shared memory",
    "description": "Failed to map shared memory segment into process address space",
    "common_causes": "Address space exhaustion, system limits, memory fragmentation",
    "resolution": "Restart PostgreSQL, increase system limits, optimize memory layout"
  },
  {
    "title": "ERROR: memory context allocation failed",
    "description": "Memory context allocation failed during query processing",
    "common_causes": "Memory exhaustion, fragmentation, large operations, system limits",
    "resolution": "Increase available memory, optimize queries, restart PostgreSQL"
  },
  {
    "title": "WARNING: checkpoint memory usage high",
    "description": "Checkpoint operations consuming excessive memory resources",
    "common_causes": "Large checkpoint_segments, high write activity, memory pressure",
    "resolution": "Optimize checkpoint settings, increase memory, monitor checkpoint activity"
  },
  {
    "title": "ERROR: could not allocate memory for aggregate operation",
    "description": "Aggregate function execution failed due to memory allocation issues",
    "common_causes": "Large datasets, complex aggregates, insufficient work_mem",
    "resolution": "Increase work_mem, optimize aggregate queries, use partial aggregation"
  },
  {
    "title": "FATAL: shared memory initialization failed",
    "description": "PostgreSQL failed to initialize shared memory during startup",
    "common_causes": "System limits, kernel parameters, insufficient memory, permission issues",
    "resolution": "Check kernel settings, increase memory, verify permissions, restart system"
  },
  {
    "title": "ERROR: memory allocation failed for trigger execution",
    "description": "Trigger execution failed due to insufficient memory allocation",
    "common_causes": "Complex triggers, memory leaks, large operations, insufficient memory",
    "resolution": "Optimize triggers, increase memory, monitor trigger performance"
  },
  {
    "title": "WARNING: autovacuum memory usage exceeded",
    "description": "Autovacuum process consuming more memory than expected",
    "common_causes": "Large tables, insufficient autovacuum_work_mem, memory pressure",
    "resolution": "Increase autovacuum_work_mem, optimize autovacuum settings, monitor memory"
  },
  {
    "title": "ERROR: could not allocate memory for function execution",
    "description": "Function execution failed due to memory allocation issues",
    "common_causes": "Complex functions, memory leaks, large data processing, insufficient memory",
    "resolution": "Optimize functions, increase memory, monitor function performance"
  },
  {
    "title": "FATAL: could not lock shared memory segment",
    "description": "Failed to lock shared memory segment for exclusive access",
    "common_causes": "System limits, competing processes, memory corruption, deadlocks",
    "resolution": "Restart PostgreSQL, check system limits, verify memory integrity"
  },
  {
    "title": "ERROR: memory allocation failed for replication",
    "description": "Replication process failed due to insufficient memory allocation",
    "common_causes": "Large transactions, memory pressure, replication lag, insufficient memory",
    "resolution": "Increase memory, optimize replication settings, monitor replication performance"
  },
  {
    "title": "WARNING: connection pool memory exhausted",
    "description": "Connection pool memory exhausted, affecting new connections",
    "common_causes": "Too many connections, memory leaks, insufficient pool memory",
    "resolution": "Optimize connection pooling, increase memory, monitor connection usage"
  },
  {
    "title": "ERROR: could not allocate memory for backup operation",
    "description": "Backup operation failed due to insufficient memory allocation",
    "common_causes": "Large databases, memory pressure, complex backup operations",
    "resolution": "Increase memory, optimize backup settings, schedule during low activity"
  },
  {
    "title": "FATAL: shared memory segment size mismatch",
    "description": "Shared memory segment size mismatch detected during startup",
    "common_causes": "Configuration changes, version mismatch, corrupted settings",
    "resolution": "Restart PostgreSQL, verify configuration, check version compatibility"
  },
  {
    "title": "ERROR: memory allocation failed for extension",
    "description": "Extension loading failed due to insufficient memory allocation",
    "common_causes": "Large extensions, memory pressure, extension conflicts",
    "resolution": "Increase memory, optimize extension usage, check extension compatibility"
  },
  {
    "title": "WARNING: statistics collector memory usage high",
    "description": "Statistics collector consuming excessive memory resources",
    "common_causes": "Large number of objects, memory leaks, high activity",
    "resolution": "Optimize statistics settings, increase memory, monitor collector performance"
  },
  {
    "title": "ERROR: could not allocate memory for parallel query",
    "description": "Parallel query execution failed due to memory allocation issues",
    "common_causes": "Insufficient work_mem, too many parallel workers, memory pressure",
    "resolution": "Increase work_mem, optimize parallel settings, reduce worker count"
  },
  {
    "title": "FATAL: could not unmap shared memory",
    "description": "Failed to unmap shared memory segment during shutdown",
    "common_causes": "System issues, memory corruption, process conflicts",
    "resolution": "Force restart PostgreSQL, check system integrity, verify memory state"
  },
  {
    "title": "ERROR: memory allocation failed for cursor operation",
    "description": "Cursor operation failed due to insufficient memory allocation",
    "common_causes": "Large result sets, memory pressure, cursor leaks",
    "resolution": "Optimize cursor usage, increase memory, close unused cursors"
  },
  {
    "title": "WARNING: background writer memory usage high",
    "description": "Background writer process consuming excessive memory",
    "common_causes": "High write activity, memory leaks, configuration issues",
    "resolution": "Optimize background writer settings, increase memory, monitor performance"
  },
  {
    "title": "ERROR: could not allocate memory for transaction",
    "description": "Transaction processing failed due to memory allocation issues",
    "common_causes": "Large transactions, memory pressure, transaction conflicts",
    "resolution": "Optimize transactions, increase memory, break large transactions"
  },
  {
    "title": "FATAL: shared memory segment permission denied",
    "description": "Permission denied when accessing shared memory segment",
    "common_causes": "User permissions, system security, file ownership issues",
    "resolution": "Check user permissions, verify ownership, adjust system security"
  },
  {
    "title": "ERROR: memory allocation failed for view materialization",
    "description": "Materialized view refresh failed due to memory allocation issues",
    "common_causes": "Large views, memory pressure, complex queries",
    "resolution": "Increase memory, optimize view queries, schedule during low activity"
  },
  {
    "title": "WARNING: archiver memory usage exceeded",
    "description": "WAL archiver process consuming excessive memory resources",
    "common_causes": "Large WAL files, memory leaks, archiving backlog",
    "resolution": "Optimize archiving settings, increase memory, monitor archiver performance"
  },
  {
    "title": "ERROR: could not allocate memory for constraint check",
    "description": "Constraint validation failed due to insufficient memory allocation",
    "common_causes": "Complex constraints, large datasets, memory pressure",
    "resolution": "Optimize constraints, increase memory, defer constraint checks"
  },
  {
    "title": "FATAL: shared memory segment already exists",
    "description": "Shared memory segment already exists, preventing PostgreSQL startup",
    "common_causes": "Previous unclean shutdown, process conflicts, system issues",
    "resolution": "Clean shutdown previous instance, remove shared memory, restart PostgreSQL"
  },
  {
    "title": "ERROR: memory allocation failed for sequence operation",
    "description": "Sequence operation failed due to memory allocation issues",
    "common_causes": "Memory pressure, sequence conflicts, system limits",
    "resolution": "Increase memory, optimize sequence usage, monitor system resources"
  },
  {
    "title": "WARNING: logical replication memory usage high",
    "description": "Logical replication consuming excessive memory resources",
    "common_causes": "Large transactions, memory leaks, replication conflicts",
    "resolution": "Optimize replication settings, increase memory, monitor replication"
  },
  {
    "title": "ERROR: could not allocate memory for partition operation",
    "description": "Partition operation failed due to insufficient memory allocation",
    "common_causes": "Large partitions, memory pressure, complex partitioning",
    "resolution": "Increase memory, optimize partitioning strategy, monitor partition performance"
  },
  {
    "title": "FATAL: could not create memory context",
    "description": "Failed to create memory context for query processing",
    "common_causes": "Memory exhaustion, system limits, memory corruption",
    "resolution": "Increase memory, restart PostgreSQL, check system integrity"
  },
  {
    "title": "ERROR: memory allocation failed for foreign key check",
    "description": "Foreign key validation failed due to memory allocation issues",
    "common_causes": "Large reference tables, memory pressure, complex relationships",
    "resolution": "Increase memory, optimize foreign key design, defer checks"
  },
  {
    "title": "WARNING: startup process memory usage high",
    "description": "PostgreSQL startup process consuming excessive memory",
    "common_causes": "Large recovery operations, memory leaks, configuration issues",
    "resolution": "Optimize startup settings, increase memory, monitor startup performance"
  },
  {
    "title": "ERROR: could not allocate memory for lock table",
    "description": "Lock table allocation failed due to insufficient memory",
    "common_causes": "Too many locks, memory pressure, lock conflicts",
    "resolution": "Increase max_locks_per_transaction, optimize locking, increase memory"
  },
  {
    "title": "FATAL: shared memory segment not found",
    "description": "Required shared memory segment not found during operation",
    "common_causes": "System cleanup, memory corruption, process conflicts",
    "resolution": "Restart PostgreSQL, check system state, verify memory integrity"
  },
  {
    "title": "ERROR: memory allocation failed for toast operation",
    "description": "TOAST operation failed due to insufficient memory allocation",
    "common_causes": "Large objects, memory pressure, TOAST table issues",
    "resolution": "Increase memory, optimize TOAST settings, monitor large object usage"
  },
  {
    "title": "WARNING: recovery process memory usage high",
    "description": "Recovery process consuming excessive memory during startup",
    "common_causes": "Large recovery operations, memory leaks, WAL replay issues",
    "resolution": "Optimize recovery settings, increase memory, monitor recovery progress"
  },
  {
    "title": "ERROR: could not allocate memory for tablespace operation",
    "description": "Tablespace operation failed due to memory allocation issues",
    "common_causes": "Large tablespaces, memory pressure, I/O operations",
    "resolution": "Increase memory, optimize tablespace usage, monitor I/O performance"
  },
  {
    "title": "FATAL: could not initialize memory allocator",
    "description": "Memory allocator initialization failed during PostgreSQL startup",
    "common_causes": "System limits, memory corruption, configuration issues",
    "resolution": "Check system configuration, restart PostgreSQL, verify memory state"
  },
  {
    "title": "ERROR: memory allocation failed for full text search",
    "description": "Full text search operation failed due to insufficient memory",
    "common_causes": "Large text indexes, memory pressure, complex search queries",
    "resolution": "Increase memory, optimize text search, monitor search performance"
  },
  {
    "title": "WARNING: logger process memory usage high",
    "description": "Logging process consuming excessive memory resources",
    "common_causes": "High logging activity, memory leaks, large log entries",
    "resolution": "Optimize logging settings, increase memory, monitor log performance"
  },
  {
    "title": "ERROR: could not allocate memory for rule execution",
    "description": "Rule execution failed due to insufficient memory allocation",
    "common_causes": "Complex rules, memory pressure, rule conflicts",
    "resolution": "Optimize rules, increase memory, monitor rule performance"
  },
  {
    "title": "FATAL: shared memory segment access violation",
    "description": "Access violation detected in shared memory segment",
    "common_causes": "Memory corruption, hardware issues, software bugs",
    "resolution": "Restart PostgreSQL, check hardware, verify system integrity"
  },
  {
    "title": "ERROR: memory allocation failed for domain check",
    "description": "Domain constraint check failed due to memory allocation issues",
    "common_causes": "Complex domains, memory pressure, constraint validation",
    "resolution": "Optimize domain constraints, increase memory, defer validation"
  },
  {
    "title": "WARNING: autovacuum launcher memory usage high",
    "description": "Autovacuum launcher consuming excessive memory resources",
    "common_causes": "Many databases, memory leaks, high autovacuum activity",
    "resolution": "Optimize autovacuum settings, increase memory, monitor launcher"
  },
  {
    "title": "ERROR: could not allocate memory for type conversion",
    "description": "Data type conversion failed due to insufficient memory allocation",
    "common_causes": "Large data conversions, memory pressure, complex types",
    "resolution": "Increase memory, optimize type conversions, monitor performance"
  },
  {
    "title": "FATAL: could not validate shared memory",
    "description": "Shared memory validation failed during startup or operation",
    "common_causes": "Memory corruption, version mismatch, system issues",
    "resolution": "Restart PostgreSQL, check version compatibility, verify memory"
  },
  {
    "title": "ERROR: memory allocation failed for array operation",
    "description": "Array operation failed due to insufficient memory allocation",
    "common_causes": "Large arrays, memory pressure, complex array operations",
    "resolution": "Increase memory, optimize array usage, monitor array performance"
  },
  {
    "title": "WARNING: checkpointer memory usage exceeded",
    "description": "Checkpointer process consuming more memory than expected",
    "common_causes": "Large checkpoints, memory leaks, high write activity",
    "resolution": "Optimize checkpoint settings, increase memory, monitor checkpointer"
  },
  {
    "title": "ERROR: could not allocate memory for JSON processing",
    "description": "JSON operation failed due to insufficient memory allocation",
    "common_causes": "Large JSON documents, memory pressure, complex JSON operations",
    "resolution": "Increase memory, optimize JSON usage, monitor JSON performance"
  },
  {
    "title": "FATAL: shared memory segment version mismatch",
    "description": "Shared memory segment version mismatch detected",
    "common_causes": "PostgreSQL version change, upgrade issues, configuration mismatch",
    "resolution": "Complete PostgreSQL upgrade, restart cleanly, verify configuration"
  },
  {
    "title": "ERROR: memory allocation failed for XML processing",
    "description": "XML operation failed due to insufficient memory allocation",
    "common_causes": "Large XML documents, memory pressure, complex XML operations",
    "resolution": "Increase memory, optimize XML usage, monitor XML performance"
  },
  {
    "title": "WARNING: wal writer memory usage high",
    "description": "WAL writer process consuming excessive memory resources",
    "common_causes": "High write activity, memory leaks, WAL configuration issues",
    "resolution": "Optimize WAL settings, increase memory, monitor WAL writer"
  },
  {
    "title": "ERROR: could not allocate memory for regex operation",
    "description": "Regular expression operation failed due to memory allocation issues",
    "common_causes": "Complex regex patterns, memory pressure, large text processing",
    "resolution": "Optimize regex patterns, increase memory, monitor regex performance"
  },
  {
    "title": "FATAL: could not cleanup shared memory",
    "description": "Failed to cleanup shared memory during shutdown",
    "common_causes": "System issues, process conflicts, memory corruption",
    "resolution": "Force cleanup, restart system, verify memory state"
  },
  {
    "title": "ERROR: memory allocation failed for encryption",
    "description": "Encryption operation failed due to insufficient memory allocation",
    "common_causes": "Large encrypted data, memory pressure, encryption overhead",
    "resolution": "Increase memory, optimize encryption usage, monitor performance"
  },
  {
    "title": "WARNING: background worker memory usage high",
    "description": "Background worker process consuming excessive memory",
    "common_causes": "Worker memory leaks, large operations, configuration issues",
    "resolution": "Optimize worker settings, increase memory, monitor workers"
  },
  {
    "title": "ERROR: could not allocate memory for compression",
    "description": "Data compression operation failed due to memory allocation issues",
    "common_causes": "Large data compression, memory pressure, compression overhead",
    "resolution": "Increase memory, optimize compression settings, monitor performance"
  },
  {
    "title": "FATAL: shared memory segment corrupted header",
    "description": "Shared memory segment header corruption detected",
    "common_causes": "Memory corruption, hardware issues, system crashes",
    "resolution": "Restart PostgreSQL, check hardware, restore from backup"
  },
  {
    "title": "ERROR: memory allocation failed for hash index",
    "description": "Hash index operation failed due to insufficient memory allocation",
    "common_causes": "Large hash indexes, memory pressure, index operations",
    "resolution": "Increase memory, optimize hash index usage, monitor performance"
  },
  {
    "title": "WARNING: parallel worker memory usage exceeded",
    "description": "Parallel worker consuming more memory than allocated",
    "common_causes": "Large parallel operations, memory leaks, worker conflicts",
    "resolution": "Optimize parallel settings, increase memory, monitor workers"
  },
  {
    "title": "ERROR: could not allocate memory for GIN index",
    "description": "GIN index operation failed due to memory allocation issues",
    "common_causes": "Large GIN indexes, memory pressure, index maintenance",
    "resolution": "Increase maintenance_work_mem, optimize GIN usage, monitor performance"
  },
  {
    "title": "FATAL: could not reserve shared memory",
    "description": "Failed to reserve required shared memory during startup",
    "common_causes": "System limits, competing processes, insufficient memory",
    "resolution": "Increase system memory, adjust limits, restart PostgreSQL"
  },
  {
    "title": "ERROR: memory allocation failed for GiST index",
    "description": "GiST index operation failed due to insufficient memory allocation",
    "common_causes": "Large GiST indexes, memory pressure, spatial operations",
    "resolution": "Increase memory, optimize GiST usage, monitor spatial performance"
  },
  {
    "title": "WARNING: vacuum worker memory usage high",
    "description": "Vacuum worker process consuming excessive memory",
    "common_causes": "Large vacuum operations, memory leaks, worker issues",
    "resolution": "Optimize vacuum settings, increase memory, monitor workers"
  },
  {
    "title": "ERROR: could not allocate memory for SP-GiST index",
    "description": "SP-GiST index operation failed due to memory allocation issues",
    "common_causes": "Large SP-GiST indexes, memory pressure, index operations",
    "resolution": "Increase memory, optimize SP-GiST usage, monitor performance"
  },
  {
    "title": "FATAL: shared memory segment limit exceeded",
    "description": "System shared memory segment limit exceeded",
    "common_causes": "Too many segments, system limits, configuration issues",
    "resolution": "Increase system limits, optimize memory usage, restart PostgreSQL"
  },
  {
    "title": "ERROR: memory allocation failed for BRIN index",
    "description": "BRIN index operation failed due to insufficient memory allocation",
    "common_causes": "Large BRIN indexes, memory pressure, index maintenance",
    "resolution": "Increase memory, optimize BRIN usage, monitor performance"
  },
  {
    "title": "WARNING: replication slot memory usage high",
    "description": "Replication slot consuming excessive memory resources",
    "common_causes": "Slot lag, memory leaks, large transactions",
    "resolution": "Monitor slot lag, optimize replication, increase memory"
  },
  {
    "title": "ERROR: could not allocate memory for bloom filter",
    "description": "Bloom filter operation failed due to memory allocation issues",
    "common_causes": "Large bloom filters, memory pressure, filter operations",
    "resolution": "Increase memory, optimize bloom filter usage, monitor performance"
  },
  {
    "title": "FATAL: could not protect shared memory",
    "description": "Failed to set memory protection on shared memory segment",
    "common_causes": "System security, permission issues, memory corruption",
    "resolution": "Check system security, verify permissions, restart PostgreSQL"
  },
  {
    "title": "ERROR: memory allocation failed for window function",
    "description": "Window function execution failed due to insufficient memory",
    "common_causes": "Large window operations, memory pressure, complex functions",
    "resolution": "Increase work_mem, optimize window functions, monitor performance"
  },
  {
    "title": "WARNING: logical decoding memory usage high",
    "description": "Logical decoding consuming excessive memory resources",
    "common_causes": "Large transactions, memory leaks, decoding overhead",
    "resolution": "Optimize decoding settings, increase memory, monitor decoding"
  },
  {
    "title": "ERROR: could not allocate memory for CTE processing",
    "description": "Common Table Expression processing failed due to memory issues",
    "common_causes": "Large CTEs, recursive queries, memory pressure",
    "resolution": "Optimize CTE queries, increase work_mem, monitor performance"
  },
  {
    "title": "FATAL: shared memory segment read error",
    "description": "Error reading from shared memory segment",
    "common_causes": "Hardware issues, memory corruption, I/O problems",
    "resolution": "Check hardware, restart PostgreSQL, verify system integrity"
  },
  {
    "title": "ERROR: memory allocation failed for lateral join",
    "description": "Lateral join operation failed due to insufficient memory allocation",
    "common_causes": "Complex lateral joins, memory pressure, large datasets",
    "resolution": "Increase work_mem, optimize join queries, monitor performance"
  },
  {
    "title": "WARNING: publication memory usage exceeded",
    "description": "Logical replication publication consuming excessive memory",
    "common_causes": "Large publications, memory leaks, replication overhead",
    "resolution": "Optimize publication settings, increase memory, monitor replication"
  },
  {
    "title": "ERROR: could not allocate memory for subscription",
    "description": "Logical replication subscription failed due to memory issues",
    "common_causes": "Large subscriptions, memory pressure, replication conflicts",
    "resolution": "Optimize subscription settings, increase memory, monitor replication"
  },
  {
    "title": "FATAL: shared memory segment write error",
    "description": "Error writing to shared memory segment",
    "common_causes": "Hardware issues, memory corruption, system problems",
    "resolution": "Check hardware, restart PostgreSQL, verify system state"
  },
  {
    "title": "ERROR: memory allocation failed for range type",
    "description": "Range type operation failed due to insufficient memory allocation",
    "common_causes": "Large range operations, memory pressure, complex ranges",
    "resolution": "Increase memory, optimize range usage, monitor performance"
  },
  {
    "title": "WARNING: tablesync worker memory usage high",
    "description": "Table synchronization worker consuming excessive memory",
    "common_causes": "Large table sync, memory leaks, sync conflicts",
    "resolution": "Optimize sync settings, increase memory, monitor workers"
  },
  {
    "title": "ERROR: could not allocate memory for multirange type",
    "description": "Multirange type operation failed due to memory allocation issues",
    "common_causes": "Large multirange operations, memory pressure, complex types",
    "resolution": "Increase memory, optimize multirange usage, monitor performance"
  },
  {
    "title": "FATAL: shared memory segment checksum error",
    "description": "Shared memory segment checksum validation failed",
    "common_causes": "Memory corruption, hardware issues, data integrity problems",
    "resolution": "Restart PostgreSQL, check hardware, verify data integrity"
  },
  {
    "title": "ERROR: memory allocation failed for generated column",
    "description": "Generated column computation failed due to memory issues",
    "common_causes": "Complex expressions, memory pressure, large computations",
    "resolution": "Optimize expressions, increase memory, monitor column performance"
  },
  {
    "title": "WARNING: apply worker memory usage exceeded",
    "description": "Logical replication apply worker consuming excessive memory",
    "common_causes": "Large transactions, memory leaks, apply conflicts",
    "resolution": "Optimize apply settings, increase memory, monitor workers"
  },
  {
    "title": "ERROR: could not allocate memory for partition pruning",
    "description": "Partition pruning failed due to insufficient memory allocation",
    "common_causes": "Many partitions, memory pressure, complex pruning logic",
    "resolution": "Increase memory, optimize partitioning, monitor pruning performance"
  },
  {
    "title": "FATAL: could not synchronize shared memory",
    "description": "Failed to synchronize shared memory across processes",
    "common_causes": "Process conflicts, memory corruption, synchronization issues",
    "resolution": "Restart PostgreSQL, check process state, verify memory integrity"
  },
  {
    "title": "ERROR: memory allocation failed for JIT compilation",
    "description": "JIT compilation failed due to insufficient memory allocation",
    "common_causes": "Large JIT operations, memory pressure, compilation overhead",
    "resolution": "Optimize JIT settings, increase memory, monitor compilation"
  }
];