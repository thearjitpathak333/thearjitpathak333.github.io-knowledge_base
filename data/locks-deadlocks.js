// Auto-generated from locks-deadlocks.json
window.locks_deadlocks = [
  {
    "title": "ERROR: deadlock detected",
    "description": "This error occurs when two or more transactions are waiting for each other to release locks, creating a circular dependency that can never be resolved without intervention. PostgreSQL's lock manager automatically detects this situation, aborts one of the transactions, and returns this error.",
    "common_causes": "Two transactions updating the same set of rows but in a different order. Explicitly locking multiple tables (e.g., with `LOCK TABLE`) in an inconsistent order across different application functions. Concurrent updates to parent/child tables that involve foreign key constraints.",
    "resolution": "Ensure that all application code that accesses multiple resources does so in a consistent, well-defined order. Use explicit locking (`SELECT ... FOR UPDATE`) early in the transaction to claim rows. Consider using advisory locks for more complex, application-level locking logic. Analyze the detailed log entry, which specifies which transactions and locks were involved."
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 1",
    "description": "Transaction waited too long to acquire lock on database object (Variation 1)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 1",
    "description": "High contention on advisory locks causing performance degradation (Variation 1)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 2",
    "description": "Transaction waited too long to acquire lock on database object (Variation 2)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 2",
    "description": "High contention on advisory locks causing performance degradation (Variation 2)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 3",
    "description": "Transaction waited too long to acquire lock on database object (Variation 3)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 3",
    "description": "High contention on advisory locks causing performance degradation (Variation 3)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 4",
    "description": "Transaction waited too long to acquire lock on database object (Variation 4)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 4",
    "description": "High contention on advisory locks causing performance degradation (Variation 4)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 5",
    "description": "Transaction waited too long to acquire lock on database object (Variation 5)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 5",
    "description": "High contention on advisory locks causing performance degradation (Variation 5)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 6",
    "description": "Transaction waited too long to acquire lock on database object (Variation 6)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 6",
    "description": "High contention on advisory locks causing performance degradation (Variation 6)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 7",
    "description": "Transaction waited too long to acquire lock on database object (Variation 7)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 7",
    "description": "High contention on advisory locks causing performance degradation (Variation 7)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 8",
    "description": "Transaction waited too long to acquire lock on database object (Variation 8)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 8",
    "description": "High contention on advisory locks causing performance degradation (Variation 8)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 9",
    "description": "Transaction waited too long to acquire lock on database object (Variation 9)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 9",
    "description": "High contention on advisory locks causing performance degradation (Variation 9)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 10",
    "description": "Transaction waited too long to acquire lock on database object (Variation 10)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 10",
    "description": "High contention on advisory locks causing performance degradation (Variation 10)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 11",
    "description": "Transaction waited too long to acquire lock on database object (Variation 11)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 11",
    "description": "High contention on advisory locks causing performance degradation (Variation 11)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 12",
    "description": "Transaction waited too long to acquire lock on database object (Variation 12)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 12",
    "description": "High contention on advisory locks causing performance degradation (Variation 12)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 13",
    "description": "Transaction waited too long to acquire lock on database object (Variation 13)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 13",
    "description": "High contention on advisory locks causing performance degradation (Variation 13)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 14",
    "description": "Transaction waited too long to acquire lock on database object (Variation 14)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 14",
    "description": "High contention on advisory locks causing performance degradation (Variation 14)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 15",
    "description": "Transaction waited too long to acquire lock on database object (Variation 15)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 15",
    "description": "High contention on advisory locks causing performance degradation (Variation 15)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 16",
    "description": "Transaction waited too long to acquire lock on database object (Variation 16)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 16",
    "description": "High contention on advisory locks causing performance degradation (Variation 16)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 17",
    "description": "Transaction waited too long to acquire lock on database object (Variation 17)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 17",
    "description": "High contention on advisory locks causing performance degradation (Variation 17)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 18",
    "description": "Transaction waited too long to acquire lock on database object (Variation 18)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 18",
    "description": "High contention on advisory locks causing performance degradation (Variation 18)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 19",
    "description": "Transaction waited too long to acquire lock on database object (Variation 19)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 19",
    "description": "High contention on advisory locks causing performance degradation (Variation 19)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 20",
    "description": "Transaction waited too long to acquire lock on database object (Variation 20)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 20",
    "description": "High contention on advisory locks causing performance degradation (Variation 20)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 21",
    "description": "Transaction waited too long to acquire lock on database object (Variation 21)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 21",
    "description": "High contention on advisory locks causing performance degradation (Variation 21)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 22",
    "description": "Transaction waited too long to acquire lock on database object (Variation 22)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 22",
    "description": "High contention on advisory locks causing performance degradation (Variation 22)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 23",
    "description": "Transaction waited too long to acquire lock on database object (Variation 23)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 23",
    "description": "High contention on advisory locks causing performance degradation (Variation 23)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 24",
    "description": "Transaction waited too long to acquire lock on database object (Variation 24)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 24",
    "description": "High contention on advisory locks causing performance degradation (Variation 24)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 25",
    "description": "Transaction waited too long to acquire lock on database object (Variation 25)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 25",
    "description": "High contention on advisory locks causing performance degradation (Variation 25)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 26",
    "description": "Transaction waited too long to acquire lock on database object (Variation 26)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 26",
    "description": "High contention on advisory locks causing performance degradation (Variation 26)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 27",
    "description": "Transaction waited too long to acquire lock on database object (Variation 27)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 27",
    "description": "High contention on advisory locks causing performance degradation (Variation 27)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 28",
    "description": "Transaction waited too long to acquire lock on database object (Variation 28)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 28",
    "description": "High contention on advisory locks causing performance degradation (Variation 28)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 29",
    "description": "Transaction waited too long to acquire lock on database object (Variation 29)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 29",
    "description": "High contention on advisory locks causing performance degradation (Variation 29)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 30",
    "description": "Transaction waited too long to acquire lock on database object (Variation 30)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 30",
    "description": "High contention on advisory locks causing performance degradation (Variation 30)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 31",
    "description": "Transaction waited too long to acquire lock on database object (Variation 31)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 31",
    "description": "High contention on advisory locks causing performance degradation (Variation 31)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 32",
    "description": "Transaction waited too long to acquire lock on database object (Variation 32)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 32",
    "description": "High contention on advisory locks causing performance degradation (Variation 32)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 33",
    "description": "Transaction waited too long to acquire lock on database object (Variation 33)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 33",
    "description": "High contention on advisory locks causing performance degradation (Variation 33)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 34",
    "description": "Transaction waited too long to acquire lock on database object (Variation 34)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 34",
    "description": "High contention on advisory locks causing performance degradation (Variation 34)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 35",
    "description": "Transaction waited too long to acquire lock on database object (Variation 35)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 35",
    "description": "High contention on advisory locks causing performance degradation (Variation 35)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 36",
    "description": "Transaction waited too long to acquire lock on database object (Variation 36)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 36",
    "description": "High contention on advisory locks causing performance degradation (Variation 36)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 37",
    "description": "Transaction waited too long to acquire lock on database object (Variation 37)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 37",
    "description": "High contention on advisory locks causing performance degradation (Variation 37)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 38",
    "description": "Transaction waited too long to acquire lock on database object (Variation 38)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 38",
    "description": "High contention on advisory locks causing performance degradation (Variation 38)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 39",
    "description": "Transaction waited too long to acquire lock on database object (Variation 39)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 39",
    "description": "High contention on advisory locks causing performance degradation (Variation 39)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 40",
    "description": "Transaction waited too long to acquire lock on database object (Variation 40)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 40",
    "description": "High contention on advisory locks causing performance degradation (Variation 40)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 41",
    "description": "Transaction waited too long to acquire lock on database object (Variation 41)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 41",
    "description": "High contention on advisory locks causing performance degradation (Variation 41)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 42",
    "description": "Transaction waited too long to acquire lock on database object (Variation 42)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 42",
    "description": "High contention on advisory locks causing performance degradation (Variation 42)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 43",
    "description": "Transaction waited too long to acquire lock on database object (Variation 43)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 43",
    "description": "High contention on advisory locks causing performance degradation (Variation 43)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 44",
    "description": "Transaction waited too long to acquire lock on database object (Variation 44)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 44",
    "description": "High contention on advisory locks causing performance degradation (Variation 44)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 45",
    "description": "Transaction waited too long to acquire lock on database object (Variation 45)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 45",
    "description": "High contention on advisory locks causing performance degradation (Variation 45)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 46",
    "description": "Transaction waited too long to acquire lock on database object (Variation 46)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 46",
    "description": "High contention on advisory locks causing performance degradation (Variation 46)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 47",
    "description": "Transaction waited too long to acquire lock on database object (Variation 47)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 47",
    "description": "High contention on advisory locks causing performance degradation (Variation 47)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 48",
    "description": "Transaction waited too long to acquire lock on database object (Variation 48)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 48",
    "description": "High contention on advisory locks causing performance degradation (Variation 48)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 49",
    "description": "Transaction waited too long to acquire lock on database object (Variation 49)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 49",
    "description": "High contention on advisory locks causing performance degradation (Variation 49)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 50",
    "description": "Transaction waited too long to acquire lock on database object (Variation 50)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 50",
    "description": "High contention on advisory locks causing performance degradation (Variation 50)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 51",
    "description": "Transaction waited too long to acquire lock on database object (Variation 51)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 51",
    "description": "High contention on advisory locks causing performance degradation (Variation 51)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 52",
    "description": "Transaction waited too long to acquire lock on database object (Variation 52)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 52",
    "description": "High contention on advisory locks causing performance degradation (Variation 52)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 53",
    "description": "Transaction waited too long to acquire lock on database object (Variation 53)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 53",
    "description": "High contention on advisory locks causing performance degradation (Variation 53)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 54",
    "description": "Transaction waited too long to acquire lock on database object (Variation 54)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 54",
    "description": "High contention on advisory locks causing performance degradation (Variation 54)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 55",
    "description": "Transaction waited too long to acquire lock on database object (Variation 55)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 55",
    "description": "High contention on advisory locks causing performance degradation (Variation 55)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 56",
    "description": "Transaction waited too long to acquire lock on database object (Variation 56)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 56",
    "description": "High contention on advisory locks causing performance degradation (Variation 56)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 57",
    "description": "Transaction waited too long to acquire lock on database object (Variation 57)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 57",
    "description": "High contention on advisory locks causing performance degradation (Variation 57)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 58",
    "description": "Transaction waited too long to acquire lock on database object (Variation 58)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 58",
    "description": "High contention on advisory locks causing performance degradation (Variation 58)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 59",
    "description": "Transaction waited too long to acquire lock on database object (Variation 59)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 59",
    "description": "High contention on advisory locks causing performance degradation (Variation 59)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 60",
    "description": "Transaction waited too long to acquire lock on database object (Variation 60)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 60",
    "description": "High contention on advisory locks causing performance degradation (Variation 60)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 61",
    "description": "Transaction waited too long to acquire lock on database object (Variation 61)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 61",
    "description": "High contention on advisory locks causing performance degradation (Variation 61)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 62",
    "description": "Transaction waited too long to acquire lock on database object (Variation 62)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 62",
    "description": "High contention on advisory locks causing performance degradation (Variation 62)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 63",
    "description": "Transaction waited too long to acquire lock on database object (Variation 63)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 63",
    "description": "High contention on advisory locks causing performance degradation (Variation 63)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 64",
    "description": "Transaction waited too long to acquire lock on database object (Variation 64)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 64",
    "description": "High contention on advisory locks causing performance degradation (Variation 64)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 65",
    "description": "Transaction waited too long to acquire lock on database object (Variation 65)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 65",
    "description": "High contention on advisory locks causing performance degradation (Variation 65)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 66",
    "description": "Transaction waited too long to acquire lock on database object (Variation 66)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 66",
    "description": "High contention on advisory locks causing performance degradation (Variation 66)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 67",
    "description": "Transaction waited too long to acquire lock on database object (Variation 67)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 67",
    "description": "High contention on advisory locks causing performance degradation (Variation 67)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 68",
    "description": "Transaction waited too long to acquire lock on database object (Variation 68)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 68",
    "description": "High contention on advisory locks causing performance degradation (Variation 68)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 69",
    "description": "Transaction waited too long to acquire lock on database object (Variation 69)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 69",
    "description": "High contention on advisory locks causing performance degradation (Variation 69)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 70",
    "description": "Transaction waited too long to acquire lock on database object (Variation 70)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 70",
    "description": "High contention on advisory locks causing performance degradation (Variation 70)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 71",
    "description": "Transaction waited too long to acquire lock on database object (Variation 71)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 71",
    "description": "High contention on advisory locks causing performance degradation (Variation 71)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 72",
    "description": "Transaction waited too long to acquire lock on database object (Variation 72)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 72",
    "description": "High contention on advisory locks causing performance degradation (Variation 72)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 73",
    "description": "Transaction waited too long to acquire lock on database object (Variation 73)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 73",
    "description": "High contention on advisory locks causing performance degradation (Variation 73)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 74",
    "description": "Transaction waited too long to acquire lock on database object (Variation 74)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 74",
    "description": "High contention on advisory locks causing performance degradation (Variation 74)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 75",
    "description": "Transaction waited too long to acquire lock on database object (Variation 75)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 75",
    "description": "High contention on advisory locks causing performance degradation (Variation 75)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 76",
    "description": "Transaction waited too long to acquire lock on database object (Variation 76)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 76",
    "description": "High contention on advisory locks causing performance degradation (Variation 76)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 77",
    "description": "Transaction waited too long to acquire lock on database object (Variation 77)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 77",
    "description": "High contention on advisory locks causing performance degradation (Variation 77)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 78",
    "description": "Transaction waited too long to acquire lock on database object (Variation 78)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 78",
    "description": "High contention on advisory locks causing performance degradation (Variation 78)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 79",
    "description": "Transaction waited too long to acquire lock on database object (Variation 79)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 79",
    "description": "High contention on advisory locks causing performance degradation (Variation 79)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 80",
    "description": "Transaction waited too long to acquire lock on database object (Variation 80)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 80",
    "description": "High contention on advisory locks causing performance degradation (Variation 80)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 81",
    "description": "Transaction waited too long to acquire lock on database object (Variation 81)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 81",
    "description": "High contention on advisory locks causing performance degradation (Variation 81)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 82",
    "description": "Transaction waited too long to acquire lock on database object (Variation 82)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 82",
    "description": "High contention on advisory locks causing performance degradation (Variation 82)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 83",
    "description": "Transaction waited too long to acquire lock on database object (Variation 83)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 83",
    "description": "High contention on advisory locks causing performance degradation (Variation 83)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 84",
    "description": "Transaction waited too long to acquire lock on database object (Variation 84)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 84",
    "description": "High contention on advisory locks causing performance degradation (Variation 84)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 85",
    "description": "Transaction waited too long to acquire lock on database object (Variation 85)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 85",
    "description": "High contention on advisory locks causing performance degradation (Variation 85)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 86",
    "description": "Transaction waited too long to acquire lock on database object (Variation 86)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 86",
    "description": "High contention on advisory locks causing performance degradation (Variation 86)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 87",
    "description": "Transaction waited too long to acquire lock on database object (Variation 87)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 87",
    "description": "High contention on advisory locks causing performance degradation (Variation 87)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 88",
    "description": "Transaction waited too long to acquire lock on database object (Variation 88)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 88",
    "description": "High contention on advisory locks causing performance degradation (Variation 88)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 89",
    "description": "Transaction waited too long to acquire lock on database object (Variation 89)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 89",
    "description": "High contention on advisory locks causing performance degradation (Variation 89)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 90",
    "description": "Transaction waited too long to acquire lock on database object (Variation 90)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 90",
    "description": "High contention on advisory locks causing performance degradation (Variation 90)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 91",
    "description": "Transaction waited too long to acquire lock on database object (Variation 91)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 91",
    "description": "High contention on advisory locks causing performance degradation (Variation 91)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 92",
    "description": "Transaction waited too long to acquire lock on database object (Variation 92)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 92",
    "description": "High contention on advisory locks causing performance degradation (Variation 92)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 93",
    "description": "Transaction waited too long to acquire lock on database object (Variation 93)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 93",
    "description": "High contention on advisory locks causing performance degradation (Variation 93)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 94",
    "description": "Transaction waited too long to acquire lock on database object (Variation 94)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 94",
    "description": "High contention on advisory locks causing performance degradation (Variation 94)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 95",
    "description": "Transaction waited too long to acquire lock on database object (Variation 95)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 95",
    "description": "High contention on advisory locks causing performance degradation (Variation 95)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 96",
    "description": "Transaction waited too long to acquire lock on database object (Variation 96)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 96",
    "description": "High contention on advisory locks causing performance degradation (Variation 96)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 97",
    "description": "Transaction waited too long to acquire lock on database object (Variation 97)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 97",
    "description": "High contention on advisory locks causing performance degradation (Variation 97)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 98",
    "description": "Transaction waited too long to acquire lock on database object (Variation 98)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 98",
    "description": "High contention on advisory locks causing performance degradation (Variation 98)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 99",
    "description": "Transaction waited too long to acquire lock on database object (Variation 99)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "WARNING: Advisory lock contention detected 99",
    "description": "High contention on advisory locks causing performance degradation (Variation 99)",
    "common_causes": "Inefficient advisory lock usage, high concurrency on shared resources, lock granularity issues",
    "resolution": "Optimize advisory lock usage, reduce lock duration, improve lock granularity, implement lock queuing"
  },
  {
    "title": "ERROR: Lock wait timeout exceeded for table 100",
    "description": "Transaction waited too long to acquire lock on database object (Variation 100)",
    "common_causes": "Long-running transactions, high concurrency, inefficient locking patterns, lock escalation",
    "resolution": "Optimize transaction duration, reduce lock scope, implement proper locking order, use lock timeouts"
  },
  {
    "title": "ERROR: could not obtain lock on row in relation",
    "description": "Row-level lock acquisition failed due to concurrent access",
    "common_causes": "Multiple transactions trying to update the same row, SELECT FOR UPDATE conflicts, long-running transactions holding row locks",
    "resolution": "Use SELECT FOR UPDATE NOWAIT, implement retry logic, reduce transaction duration, use proper isolation levels"
  },
  {
    "title": "ERROR: tuple concurrently updated",
    "description": "Row was modified by another transaction during current transaction",
    "common_causes": "Concurrent updates to the same row, optimistic locking failures, race conditions in application logic",
    "resolution": "Implement proper concurrency control, use SELECT FOR UPDATE, handle update conflicts in application code"
  },
  {
    "title": "ERROR: could not serialize access due to concurrent update",
    "description": "Serializable isolation level conflict detected",
    "common_causes": "Concurrent transactions modifying overlapping data sets, serializable isolation level conflicts",
    "resolution": "Lower isolation level if appropriate, implement transaction retry logic, optimize transaction ordering"
  },
  {
    "title": "ERROR: lock timeout exceeded",
    "description": "Generic lock timeout error",
    "common_causes": "Long-running transactions, high lock contention, inefficient query patterns",
    "resolution": "Optimize queries, reduce transaction scope, implement lock timeouts, use connection pooling"
  },
  {
    "title": "ERROR: relation does not exist during lock acquisition",
    "description": "Table was dropped while trying to acquire lock",
    "common_causes": "Concurrent DDL operations, table drops during lock acquisition, schema changes",
    "resolution": "Coordinate DDL operations, use proper locking order, implement schema change management"
  },
  {
    "title": "WARNING: excessive lock queue length detected",
    "description": "Too many transactions waiting for locks",
    "common_causes": "High concurrency, lock bottlenecks, inefficient locking patterns",
    "resolution": "Optimize locking strategy, reduce lock duration, implement lock-free algorithms where possible"
  },
  {
    "title": "ERROR: shared lock upgrade to exclusive failed",
    "description": "Cannot upgrade shared lock to exclusive lock",
    "common_causes": "Multiple shared locks preventing exclusive access, lock upgrade deadlocks",
    "resolution": "Acquire exclusive locks early, avoid lock upgrades, use SELECT FOR UPDATE"
  },
  {
    "title": "ERROR: lock table full",
    "description": "Lock table has reached maximum capacity",
    "common_causes": "Too many concurrent locks, insufficient lock table size, lock leaks",
    "resolution": "Increase max_locks_per_transaction, optimize locking patterns, fix lock leaks"
  },
  {
    "title": "ERROR: cannot acquire lock on system catalog",
    "description": "Failed to lock system catalog tables",
    "common_causes": "Concurrent DDL operations, system catalog contention, metadata locks",
    "resolution": "Serialize DDL operations, avoid concurrent schema changes, use proper DDL coordination"
  },
  {
    "title": "WARNING: lock escalation detected",
    "description": "Row locks escalated to table locks",
    "common_causes": "Too many row locks, lock memory exhaustion, bulk operations",
    "resolution": "Optimize bulk operations, increase lock memory, use batching strategies"
  },
  {
    "title": "ERROR: exclusive lock required but not available",
    "description": "Cannot acquire required exclusive lock",
    "common_causes": "Concurrent read operations, shared locks preventing exclusive access",
    "resolution": "Use LOCK TABLE EXCLUSIVE, coordinate access patterns, implement proper locking hierarchy"
  },
  {
    "title": "ERROR: lock conflict with recovery process",
    "description": "Lock conflicts with WAL replay or recovery",
    "common_causes": "Hot standby conflicts, recovery process locks, replication delays",
    "resolution": "Adjust hot_standby_feedback, optimize recovery settings, handle standby conflicts"
  },
  {
    "title": "WARNING: lock wait time exceeded threshold",
    "description": "Lock wait time is unusually high",
    "common_causes": "Lock contention, slow transactions, inefficient locking patterns",
    "resolution": "Monitor lock waits, optimize transaction performance, implement lock monitoring"
  },
  {
    "title": "ERROR: cannot lock relation for vacuum",
    "description": "VACUUM cannot acquire necessary locks",
    "common_causes": "Long-running transactions, concurrent access during maintenance",
    "resolution": "Schedule maintenance windows, use VACUUM with appropriate options, coordinate with application"
  },
  {
    "title": "ERROR: page lock timeout",
    "description": "Page-level lock acquisition timeout",
    "common_causes": "Page-level contention, buffer lock conflicts, I/O delays",
    "resolution": "Optimize I/O performance, reduce page contention, tune buffer settings"
  },
  {
    "title": "WARNING: advisory lock leak detected",
    "description": "Advisory locks not properly released",
    "common_causes": "Application not releasing advisory locks, connection drops, error handling issues",
    "resolution": "Implement proper lock cleanup, use session-level advisory locks, add error handling"
  },
  {
    "title": "ERROR: transaction isolation conflict",
    "description": "Isolation level conflict between transactions",
    "common_causes": "Serializable isolation conflicts, phantom reads, concurrent modifications",
    "resolution": "Adjust isolation levels, implement retry logic, optimize transaction design"
  },
  {
    "title": "ERROR: lock manager out of memory",
    "description": "Lock manager has insufficient memory",
    "common_causes": "Too many concurrent locks, memory leaks, insufficient shared memory",
    "resolution": "Increase shared memory, optimize locking patterns, fix memory leaks"
  },
  {
    "title": "WARNING: lock contention on index pages",
    "description": "High contention on index page locks",
    "common_causes": "Hot index pages, sequential inserts, index structure issues",
    "resolution": "Optimize index design, use random keys, consider index partitioning"
  },
  {
    "title": "ERROR: cannot acquire AccessExclusiveLock",
    "description": "Failed to acquire AccessExclusiveLock for DDL operation",
    "common_causes": "Concurrent transactions accessing table, long-running queries",
    "resolution": "Coordinate DDL operations, use lock timeouts, implement DDL queuing"
  },
  {
    "title": "ERROR: lock acquisition interrupted by signal",
    "description": "Lock acquisition was interrupted by system signal",
    "common_causes": "Query cancellation, connection timeouts, system signals",
    "resolution": "Handle interruptions gracefully, implement proper cleanup, use signal handling"
  },
  {
    "title": "WARNING: lock queue depth exceeds threshold",
    "description": "Too many transactions queued for locks",
    "common_causes": "Lock bottlenecks, high concurrency, slow lock holders",
    "resolution": "Optimize lock holders, implement queue management, reduce lock contention"
  },
  {
    "title": "ERROR: row lock upgrade failed",
    "description": "Cannot upgrade row lock to stronger lock mode",
    "common_causes": "Lock conflicts, concurrent access patterns, lock mode incompatibilities",
    "resolution": "Acquire stronger locks initially, avoid lock upgrades, use explicit locking"
  },
  {
    "title": "ERROR: lock table overflow",
    "description": "Lock table has exceeded capacity limits",
    "common_causes": "Too many fine-grained locks, lock table size limits, lock accumulation",
    "resolution": "Increase lock table size, optimize locking granularity, implement lock cleanup"
  },
  {
    "title": "WARNING: distributed lock coordination failure",
    "description": "Failure in distributed locking mechanism",
    "common_causes": "Network partitions, coordinator failures, distributed system issues",
    "resolution": "Implement distributed lock recovery, use consensus algorithms, handle network failures"
  },
  {
    "title": "ERROR: cannot lock for ALTER TABLE",
    "description": "ALTER TABLE cannot acquire necessary locks",
    "common_causes": "Concurrent table access, long-running transactions, DDL conflicts",
    "resolution": "Coordinate schema changes, use maintenance windows, implement DDL locking strategy"
  },
  {
    "title": "ERROR: lock wait interrupted by timeout",
    "description": "Lock wait was terminated due to timeout",
    "common_causes": "Lock timeout settings, slow lock holders, lock contention",
    "resolution": "Adjust timeout settings, optimize lock holders, implement retry mechanisms"
  },
  {
    "title": "WARNING: lock starvation detected",
    "description": "Transaction unable to acquire locks due to continuous contention",
    "common_causes": "Unfair lock scheduling, high priority transactions, lock queue management",
    "resolution": "Implement fair lock scheduling, use priority queues, optimize lock ordering"
  },
  {
    "title": "ERROR: concurrent index creation conflict",
    "description": "Conflict during concurrent index creation",
    "common_causes": "Multiple CREATE INDEX CONCURRENTLY operations, table modifications during index build",
    "resolution": "Serialize index creation, coordinate with application, use proper index build strategies"
  },
  {
    "title": "ERROR: lock mode not supported",
    "description": "Requested lock mode is not supported for this object",
    "common_causes": "Invalid lock mode requests, object type restrictions, API misuse",
    "resolution": "Use appropriate lock modes, check object compatibility, review locking API usage"
  },
  {
    "title": "WARNING: lock hold time exceeds limit",
    "description": "Transaction holding locks for too long",
    "common_causes": "Long-running transactions, inefficient queries, application design issues",
    "resolution": "Optimize transaction duration, implement transaction monitoring, break up large transactions"
  },
  {
    "title": "ERROR: cannot acquire lock due to priority",
    "description": "Lock acquisition failed due to priority constraints",
    "common_causes": "Priority-based lock scheduling, high-priority transaction conflicts",
    "resolution": "Adjust transaction priorities, implement priority management, use fair scheduling"
  },
  {
    "title": "ERROR: lock acquisition deadlock avoided",
    "description": "Potential deadlock detected and avoided",
    "common_causes": "Circular lock dependencies, deadlock prevention algorithms",
    "resolution": "Implement consistent lock ordering, use deadlock detection, optimize locking patterns"
  },
  {
    "title": "WARNING: lock memory usage high",
    "description": "Lock-related memory usage is approaching limits",
    "common_causes": "Many concurrent locks, lock table growth, memory leaks",
    "resolution": "Monitor lock memory, optimize locking patterns, increase memory limits if needed"
  },
  {
    "title": "ERROR: shared memory lock conflict",
    "description": "Conflict accessing shared memory locks",
    "common_causes": "Shared memory contention, process synchronization issues",
    "resolution": "Optimize shared memory access, implement proper synchronization, tune memory settings"
  },
  {
    "title": "ERROR: lock acquisition retry limit exceeded",
    "description": "Maximum retry attempts for lock acquisition reached",
    "common_causes": "Persistent lock contention, retry logic limits, system overload",
    "resolution": "Increase retry limits, implement exponential backoff, optimize contention sources"
  },
  {
    "title": "WARNING: lock fragmentation detected",
    "description": "Lock table fragmentation affecting performance",
    "common_causes": "Lock allocation patterns, memory fragmentation, lock table management",
    "resolution": "Implement lock table maintenance, optimize allocation patterns, consider lock table tuning"
  },
  {
    "title": "ERROR: cannot lock during backup",
    "description": "Lock acquisition failed during backup operation",
    "common_causes": "Backup process conflicts, concurrent access during backup",
    "resolution": "Coordinate backup operations, use appropriate backup methods, implement backup locking strategy"
  },
  {
    "title": "ERROR: lock version mismatch",
    "description": "Lock version incompatibility detected",
    "common_causes": "Software version conflicts, lock protocol changes, upgrade issues",
    "resolution": "Ensure version compatibility, coordinate upgrades, implement version checking"
  },
  {
    "title": "WARNING: lock performance degradation",
    "description": "Lock operations showing performance degradation",
    "common_causes": "Lock contention, system resource constraints, inefficient lock algorithms",
    "resolution": "Monitor lock performance, optimize algorithms, tune system resources"
  },
  {
    "title": "ERROR: distributed deadlock detected",
    "description": "Deadlock detected across distributed system nodes",
    "common_causes": "Cross-node lock dependencies, distributed transaction conflicts",
    "resolution": "Implement distributed deadlock detection, use global lock ordering, optimize distributed transactions"
  },
  {
    "title": "ERROR: lock cleanup failed",
    "description": "Failed to clean up locks after transaction completion",
    "common_causes": "System errors, process crashes, lock manager issues",
    "resolution": "Implement robust cleanup mechanisms, monitor lock cleanup, handle system failures"
  },
  {
    "title": "WARNING: lock latency spike detected",
    "description": "Unusual spike in lock acquisition latency",
    "common_causes": "System load, lock contention bursts, resource constraints",
    "resolution": "Monitor system performance, optimize lock paths, implement latency alerting"
  },
  {
    "title": "ERROR: cannot acquire lock on temporary table",
    "description": "Lock acquisition failed on temporary table",
    "common_causes": "Temporary table conflicts, session isolation issues",
    "resolution": "Optimize temporary table usage, ensure proper session isolation, coordinate temporary table access"
  },
  {
    "title": "ERROR: lock protocol violation",
    "description": "Violation of locking protocol detected",
    "common_causes": "Protocol implementation errors, API misuse, system bugs",
    "resolution": "Review protocol implementation, fix API usage, report system bugs"
  },
  {
    "title": "WARNING: lock fairness violation",
    "description": "Lock scheduling fairness has been violated",
    "common_causes": "Unfair lock scheduling, priority inversions, starvation conditions",
    "resolution": "Implement fair scheduling algorithms, monitor lock fairness, adjust priority mechanisms"
  },
  {
    "title": "ERROR: lock acquisition timeout during recovery",
    "description": "Lock timeout during database recovery process",
    "common_causes": "Recovery process conflicts, long recovery times, lock conflicts during startup",
    "resolution": "Optimize recovery process, adjust recovery timeouts, coordinate recovery operations"
  },
  {
    "title": "ERROR: cannot lock for replication",
    "description": "Replication process cannot acquire necessary locks",
    "common_causes": "Replication conflicts, concurrent access during replication",
    "resolution": "Coordinate replication operations, optimize replication settings, handle replication conflicts"
  },
  {
    "title": "WARNING: lock cache miss rate high",
    "description": "High miss rate in lock cache affecting performance",
    "common_causes": "Lock cache size, access patterns, cache management",
    "resolution": "Optimize lock cache size, improve cache algorithms, monitor cache performance"
  },
  {
    "title": "ERROR: lock acquisition during shutdown",
    "description": "Lock acquisition attempted during system shutdown",
    "common_causes": "Shutdown process conflicts, incomplete transaction cleanup",
    "resolution": "Implement proper shutdown procedures, handle shutdown conflicts, ensure clean termination"
  },
  {
    "title": "ERROR: concurrent lock manager failure",
    "description": "Lock manager failure in concurrent environment",
    "common_causes": "Lock manager bugs, resource exhaustion, system failures",
    "resolution": "Implement lock manager recovery, monitor system resources, handle manager failures"
  },
  {
    "title": "WARNING: lock dependency cycle risk",
    "description": "Potential lock dependency cycle detected",
    "common_causes": "Complex locking patterns, circular dependencies, deadlock risks",
    "resolution": "Implement cycle detection, optimize lock ordering, use deadlock prevention"
  },
  {
    "title": "ERROR: lock acquisition during maintenance",
    "description": "Lock acquisition failed during maintenance operations",
    "common_causes": "Maintenance window conflicts, concurrent access during maintenance",
    "resolution": "Coordinate maintenance operations, implement maintenance locking, schedule appropriately"
  },
  {
    "title": "ERROR: lock timeout during bulk operation",
    "description": "Lock timeout during bulk data operation",
    "common_causes": "Bulk operation conflicts, long-running bulk processes, lock escalation",
    "resolution": "Optimize bulk operations, use batching strategies, implement bulk operation locking"
  },
  {
    "title": "WARNING: lock contention pattern detected",
    "description": "Recurring lock contention pattern identified",
    "common_causes": "Application access patterns, hot spots, design issues",
    "resolution": "Analyze access patterns, optimize application design, implement contention reduction strategies"
  },
  {
    "title": "ERROR: cannot acquire lock for constraint check",
    "description": "Lock acquisition failed during constraint validation",
    "common_causes": "Constraint check conflicts, foreign key validation issues",
    "resolution": "Optimize constraint checking, coordinate constraint operations, implement proper validation locking"
  },
  {
    "title": "ERROR: lock acquisition during transaction rollback",
    "description": "Lock acquisition failed during transaction rollback",
    "common_causes": "Rollback process conflicts, cleanup operation issues",
    "resolution": "Optimize rollback procedures, handle rollback conflicts, implement proper cleanup locking"
  },
  {
    "title": "WARNING: lock resource exhaustion approaching",
    "description": "Lock resources approaching exhaustion limits",
    "common_causes": "High lock usage, resource limits, system scaling issues",
    "resolution": "Monitor resource usage, increase limits if needed, optimize lock usage patterns"
  },
  {
    "title": "ERROR: lock acquisition for trigger execution failed",
    "description": "Cannot acquire locks needed for trigger execution",
    "common_causes": "Trigger execution conflicts, cascading lock requirements",
    "resolution": "Optimize trigger design, coordinate trigger execution, implement trigger locking strategy"
  },
  {
    "title": "ERROR: concurrent modification during lock wait",
    "description": "Data modified while waiting for lock acquisition",
    "common_causes": "Race conditions, concurrent modifications, timing issues",
    "resolution": "Implement proper synchronization, handle race conditions, use appropriate isolation levels"
  },
  {
    "title": "WARNING: lock acquisition pattern inefficiency",
    "description": "Inefficient lock acquisition patterns detected",
    "common_causes": "Suboptimal locking strategies, unnecessary lock operations",
    "resolution": "Optimize locking patterns, eliminate unnecessary locks, implement efficient strategies"
  },
  {
    "title": "ERROR: lock acquisition for view update failed",
    "description": "Cannot acquire locks for updatable view operation",
    "common_causes": "View update conflicts, underlying table lock issues",
    "resolution": "Optimize view design, coordinate view operations, implement view locking strategy"
  },
  {
    "title": "ERROR: lock timeout during statistics update",
    "description": "Lock timeout during table statistics update",
    "common_causes": "Statistics update conflicts, ANALYZE operation issues",
    "resolution": "Schedule statistics updates appropriately, optimize ANALYZE operations, coordinate with application"
  },
  {
    "title": "WARNING: lock hold time variance high",
    "description": "High variance in lock hold times affecting predictability",
    "common_causes": "Inconsistent transaction patterns, variable query performance",
    "resolution": "Optimize transaction consistency, monitor query performance, implement predictable patterns"
  },
  {
    "title": "ERROR: cannot acquire lock for sequence operation",
    "description": "Lock acquisition failed for sequence-related operation",
    "common_causes": "Sequence contention, concurrent sequence access",
    "resolution": "Optimize sequence usage, consider sequence caching, implement sequence access coordination"
  },
  {
    "title": "ERROR: lock acquisition interrupted by checkpoint",
    "description": "Lock acquisition interrupted by checkpoint process",
    "common_causes": "Checkpoint timing conflicts, checkpoint process priorities",
    "resolution": "Coordinate checkpoint operations, optimize checkpoint settings, handle checkpoint conflicts"
  },
  {
    "title": "WARNING: lock queue imbalance detected",
    "description": "Imbalanced lock queue distribution affecting performance",
    "common_causes": "Uneven lock distribution, queue management issues",
    "resolution": "Implement queue balancing, optimize lock distribution, monitor queue performance"
  },
  {
    "title": "ERROR: lock acquisition for partition operation failed",
    "description": "Cannot acquire locks for partition-related operation",
    "common_causes": "Partition operation conflicts, cross-partition locking issues",
    "resolution": "Optimize partition operations, coordinate partition access, implement partition locking strategy"
  },
  {
    "title": "ERROR: concurrent lock release failure",
    "description": "Failed to release locks in concurrent environment",
    "common_causes": "Lock release conflicts, system errors during release",
    "resolution": "Implement robust release mechanisms, handle release failures, monitor lock cleanup"
  },
  {
    "title": "WARNING: lock acquisition rate limit exceeded",
    "description": "Lock acquisition rate has exceeded configured limits",
    "common_causes": "High lock acquisition frequency, rate limiting policies",
    "resolution": "Optimize lock acquisition patterns, adjust rate limits, implement throttling mechanisms"
  },
  {
    "title": "ERROR: lock acquisition for function execution failed",
    "description": "Cannot acquire locks needed for function execution",
    "common_causes": "Function execution conflicts, stored procedure locking issues",
    "resolution": "Optimize function design, coordinate function execution, implement function locking strategy"
  },
  {
    "title": "ERROR: distributed lock consensus failure",
    "description": "Failed to achieve consensus for distributed lock",
    "common_causes": "Network partitions, node failures, consensus algorithm issues",
    "resolution": "Implement robust consensus mechanisms, handle network failures, optimize distributed coordination"
  },
  {
    "title": "WARNING: lock metadata corruption detected",
    "description": "Corruption detected in lock metadata structures",
    "common_causes": "System errors, memory corruption, software bugs",
    "resolution": "Implement metadata validation, handle corruption recovery, monitor system integrity"
  },
  {
    "title": "ERROR: lock acquisition for extension operation failed",
    "description": "Cannot acquire locks for extension-related operation",
    "common_causes": "Extension operation conflicts, shared library locking issues",
    "resolution": "Coordinate extension operations, optimize extension loading, implement extension locking"
  },
  {
    "title": "ERROR: lock timeout during connection establishment",
    "description": "Lock timeout during database connection setup",
    "common_causes": "Connection setup conflicts, initialization locking issues",
    "resolution": "Optimize connection establishment, handle setup conflicts, implement connection locking strategy"
  },
  {
    "title": "WARNING: lock performance regression detected",
    "description": "Performance regression in lock operations detected",
    "common_causes": "System changes, configuration drift, performance degradation",
    "resolution": "Monitor performance trends, identify regression causes, implement performance recovery"
  },
  {
    "title": "ERROR: cannot acquire lock for materialized view refresh",
    "description": "Lock acquisition failed for materialized view refresh",
    "common_causes": "Materialized view conflicts, refresh operation locking issues",
    "resolution": "Coordinate view refresh operations, optimize refresh strategies, implement refresh locking"
  },
  {
    "title": "ERROR: lock acquisition during log rotation failed",
    "description": "Cannot acquire locks during log rotation process",
    "common_causes": "Log rotation conflicts, logging system locking issues",
    "resolution": "Coordinate log rotation, optimize logging operations, implement rotation locking strategy"
  },
  {
    "title": "WARNING: lock system health degradation",
    "description": "Overall lock system health showing degradation",
    "common_causes": "System stress, resource constraints, configuration issues",
    "resolution": "Monitor system health, optimize configurations, implement health recovery procedures"
  },
  {
    "title": "ERROR: lock acquisition for security check failed",
    "description": "Cannot acquire locks for security validation",
    "common_causes": "Security check conflicts, permission validation locking",
    "resolution": "Optimize security checks, coordinate validation operations, implement security locking strategy"
  },
  {
    "title": "ERROR: concurrent lock state inconsistency",
    "description": "Inconsistent lock state detected in concurrent environment",
    "common_causes": "Race conditions, state synchronization issues, system bugs",
    "resolution": "Implement state consistency checks, handle race conditions, ensure proper synchronization"
  },
  {
    "title": "WARNING: lock system capacity approaching limit",
    "description": "Lock system capacity approaching configured limits",
    "common_causes": "High system utilization, capacity planning issues",
    "resolution": "Monitor capacity usage, plan for scaling, optimize resource allocation"
  },
  {
    "title": "ERROR: lock acquisition for audit operation failed",
    "description": "Cannot acquire locks for audit trail operations",
    "common_causes": "Audit operation conflicts, logging system locking",
    "resolution": "Coordinate audit operations, optimize audit logging, implement audit locking strategy"
  },
  {
    "title": "ERROR: lock timeout during schema validation",
    "description": "Lock timeout during schema validation process",
    "common_causes": "Schema validation conflicts, metadata locking issues",
    "resolution": "Optimize schema validation, coordinate validation operations, implement validation locking"
  },
  {
    "title": "WARNING: lock operation anomaly detected",
    "description": "Anomalous behavior detected in lock operations",
    "common_causes": "Unusual access patterns, system anomalies, potential issues",
    "resolution": "Investigate anomalies, monitor system behavior, implement anomaly detection and response"
  },
  {
    "title": "ERROR: cannot acquire lock for monitoring operation",
    "description": "Lock acquisition failed for system monitoring",
    "common_causes": "Monitoring operation conflicts, system observation locking",
    "resolution": "Optimize monitoring operations, coordinate system observation, implement monitoring locking strategy"
  },
  {
    "title": "ERROR: lock acquisition for cache operation failed",
    "description": "Cannot acquire locks for cache management operations",
    "common_causes": "Cache operation conflicts, cache coherency locking",
    "resolution": "Optimize cache operations, coordinate cache management, implement cache locking strategy"
  },
  {
    "title": "WARNING: lock system stability concern",
    "description": "Stability concerns detected in lock system operation",
    "common_causes": "System instability, resource issues, configuration problems",
    "resolution": "Monitor system stability, address resource issues, optimize system configuration"
  },
  {
    "title": "ERROR: distributed lock network partition handling failed",
    "description": "Failed to handle network partition in distributed locking",
    "common_causes": "Network connectivity issues, partition handling failures",
    "resolution": "Implement partition tolerance, handle network failures gracefully, optimize distributed protocols"
  },
  {
    "title": "ERROR: lock acquisition for compression operation failed",
    "description": "Cannot acquire locks for data compression operations",
    "common_causes": "Compression operation conflicts, data processing locking",
    "resolution": "Coordinate compression operations, optimize data processing, implement compression locking strategy"
  },
  {
    "title": "WARNING: lock system resource utilization critical",
    "description": "Critical resource utilization levels in lock system",
    "common_causes": "Resource exhaustion, high system load, scaling issues",
    "resolution": "Address resource constraints, implement resource management, plan for system scaling"
  },
  {
    "title": "ERROR: lock acquisition timeout during startup sequence",
    "description": "Lock timeout during database startup sequence",
    "common_causes": "Startup process conflicts, initialization sequence issues",
    "resolution": "Optimize startup procedures, coordinate initialization, implement startup locking strategy"
  },
  {
    "title": "ERROR: concurrent lock operation validation failed",
    "description": "Validation of concurrent lock operations failed",
    "common_causes": "Operation validation conflicts, consistency check failures",
    "resolution": "Implement robust validation, handle validation failures, ensure operation consistency"
  }
];
// Additional 100 Locking & Concurrency Errors
window.locks_deadlocks.push(
  {
    "title": "ERROR: row lock escalation threshold exceeded",
    "description": "Too many row locks causing escalation to table lock",
    "common_causes": "Bulk operations, high concurrency on single table, insufficient lock memory",
    "resolution": "Optimize bulk operations, increase lock memory, use batching strategies"
  },
  {
    "title": "ERROR: phantom read detected in serializable transaction",
    "description": "Phantom read violation in serializable isolation level",
    "common_causes": "Concurrent inserts, range queries, serializable isolation conflicts",
    "resolution": "Handle serialization failures, implement retry logic, optimize query patterns"
  },
  {
    "title": "ERROR: lock wait queue overflow",
    "description": "Lock wait queue has exceeded maximum capacity",
    "common_causes": "Too many waiting transactions, lock bottlenecks, system overload",
    "resolution": "Increase queue size, optimize lock contention, implement queue management"
  },
  {
    "title": "ERROR: concurrent VACUUM lock conflict",
    "description": "VACUUM operation conflicts with concurrent transactions",
    "common_causes": "Long-running transactions during VACUUM, concurrent access patterns",
    "resolution": "Schedule VACUUM appropriately, use VACUUM options, coordinate maintenance"
  },
  {
    "title": "ERROR: foreign key lock timeout",
    "description": "Timeout acquiring locks for foreign key constraint check",
    "common_causes": "Foreign key validation conflicts, parent table locks, cascading operations",
    "resolution": "Optimize foreign key design, coordinate constraint checks, use deferred constraints"
  },
  {
    "title": "ERROR: tuple lock version conflict",
    "description": "Conflict in tuple lock versioning system",
    "common_causes": "Concurrent tuple modifications, version tracking issues, MVCC conflicts",
    "resolution": "Handle version conflicts, implement proper MVCC handling, optimize tuple access"
  },
  {
    "title": "ERROR: lock manager hash table collision",
    "description": "Hash collision in lock manager data structures",
    "common_causes": "Hash function issues, high lock density, data structure limitations",
    "resolution": "Optimize hash functions, increase hash table size, implement collision handling"
  },
  {
    "title": "ERROR: predicate lock serialization failure",
    "description": "Predicate locking serialization conflict detected",
    "common_causes": "Range query conflicts, predicate lock overlaps, serializable isolation issues",
    "resolution": "Optimize range queries, handle serialization failures, implement predicate lock management"
  },
  {
    "title": "ERROR: lock acquisition during hot standby",
    "description": "Lock acquisition failed on hot standby server",
    "common_causes": "Hot standby conflicts, replication lag, read-only transaction issues",
    "resolution": "Configure hot standby settings, handle standby conflicts, optimize replication"
  },
  {
    "title": "ERROR: concurrent CREATE INDEX lock conflict",
    "description": "Lock conflict during concurrent index creation",
    "common_causes": "Multiple concurrent index builds, table modification during index creation",
    "resolution": "Serialize index creation, coordinate with application, use CREATE INDEX CONCURRENTLY properly"
  },
  {
    "title": "ERROR: lock memory fragmentation critical",
    "description": "Critical fragmentation in lock memory allocation",
    "common_causes": "Memory allocation patterns, lock lifecycle issues, memory management problems",
    "resolution": "Implement memory defragmentation, optimize allocation patterns, tune memory settings"
  },
  {
    "title": "ERROR: transaction lock limit exceeded",
    "description": "Single transaction has exceeded maximum lock limit",
    "common_causes": "Large transactions, bulk operations, fine-grained locking",
    "resolution": "Break up large transactions, optimize locking granularity, increase transaction lock limits"
  },
  {
    "title": "ERROR: lock compatibility matrix violation",
    "description": "Lock mode compatibility rules violated",
    "common_causes": "Invalid lock mode combinations, API misuse, system bugs",
    "resolution": "Review lock mode usage, fix compatibility issues, implement proper lock mode handling"
  },
  {
    "title": "ERROR: distributed transaction lock coordination failure",
    "description": "Failed to coordinate locks across distributed transaction",
    "common_causes": "Network issues, coordinator failures, distributed system problems",
    "resolution": "Implement robust coordination, handle network failures, optimize distributed protocols"
  },
  {
    "title": "ERROR: lock acquisition during pg_dump",
    "description": "Lock conflicts during database dump operation",
    "common_causes": "Concurrent modifications during backup, dump process conflicts",
    "resolution": "Coordinate backup operations, use appropriate dump options, schedule backups properly"
  },
  {
    "title": "ERROR: subtransaction lock inheritance failure",
    "description": "Failed to inherit locks in subtransaction",
    "common_causes": "Subtransaction management issues, lock inheritance problems, nested transaction conflicts",
    "resolution": "Optimize subtransaction usage, handle lock inheritance properly, coordinate nested transactions"
  },
  {
    "title": "ERROR: lock wait graph cycle detection",
    "description": "Cycle detected in lock wait dependency graph",
    "common_causes": "Complex lock dependencies, potential deadlock conditions, circular waits",
    "resolution": "Implement deadlock prevention, optimize lock ordering, use cycle detection algorithms"
  },
  {
    "title": "ERROR: concurrent ALTER COLUMN lock conflict",
    "description": "Lock conflict during column alteration",
    "common_causes": "Concurrent table access during schema changes, DDL operation conflicts",
    "resolution": "Coordinate schema changes, use maintenance windows, implement DDL locking strategy"
  },
  {
    "title": "ERROR: lock acquisition for CLUSTER operation failed",
    "description": "Cannot acquire locks needed for CLUSTER command",
    "common_causes": "Concurrent table access, long-running transactions, CLUSTER operation conflicts",
    "resolution": "Schedule CLUSTER operations appropriately, coordinate with application, use maintenance windows"
  },
  {
    "title": "ERROR: advisory lock session cleanup failure",
    "description": "Failed to clean up advisory locks on session termination",
    "common_causes": "Session termination issues, cleanup process failures, advisory lock leaks",
    "resolution": "Implement robust cleanup, monitor advisory locks, handle session termination properly"
  },
  {
    "title": "ERROR: lock acquisition timeout during COPY",
    "description": "Lock timeout during COPY operation",
    "common_causes": "COPY operation conflicts, bulk data loading issues, concurrent access during load",
    "resolution": "Optimize COPY operations, coordinate data loading, implement bulk load locking strategy"
  },
  {
    "title": "ERROR: concurrent DROP TABLE lock acquisition failed",
    "description": "Cannot acquire locks for DROP TABLE operation",
    "common_causes": "Concurrent table access, dependent objects, DDL operation conflicts",
    "resolution": "Coordinate DDL operations, handle dependencies, implement proper drop procedures"
  },
  {
    "title": "ERROR: lock manager statistics corruption",
    "description": "Corruption detected in lock manager statistics",
    "common_causes": "Statistics collection issues, memory corruption, system errors",
    "resolution": "Reset statistics, implement statistics validation, monitor system integrity"
  },
  {
    "title": "ERROR: concurrent TRUNCATE lock conflict",
    "description": "Lock conflict during TRUNCATE operation",
    "common_causes": "Concurrent table access, TRUNCATE operation conflicts, transaction isolation issues",
    "resolution": "Coordinate TRUNCATE operations, handle concurrent access, implement truncate locking"
  },
  {
    "title": "ERROR: lock acquisition for LISTEN/NOTIFY failed",
    "description": "Cannot acquire locks for notification system",
    "common_causes": "Notification system conflicts, LISTEN/NOTIFY locking issues",
    "resolution": "Optimize notification usage, coordinate LISTEN/NOTIFY operations, handle notification conflicts"
  },
  {
    "title": "ERROR: concurrent prepared transaction lock conflict",
    "description": "Lock conflict with prepared transaction",
    "common_causes": "Prepared transaction conflicts, two-phase commit issues, long-lived prepared transactions",
    "resolution": "Manage prepared transactions properly, implement timeout handling, coordinate two-phase commits"
  },
  {
    "title": "ERROR: lock acquisition during autovacuum",
    "description": "Lock conflicts during autovacuum operation",
    "common_causes": "Autovacuum conflicts, concurrent access during maintenance, vacuum scheduling issues",
    "resolution": "Configure autovacuum settings, coordinate maintenance operations, optimize vacuum scheduling"
  },
  {
    "title": "ERROR: concurrent REINDEX lock acquisition failed",
    "description": "Cannot acquire locks for REINDEX operation",
    "common_causes": "Concurrent index access, REINDEX operation conflicts, index maintenance issues",
    "resolution": "Schedule REINDEX operations, coordinate index maintenance, use REINDEX CONCURRENTLY when available"
  },
  {
    "title": "ERROR: lock acquisition for constraint validation failed",
    "description": "Cannot acquire locks for constraint validation",
    "common_causes": "Constraint validation conflicts, CHECK constraint issues, validation locking problems",
    "resolution": "Optimize constraint validation, coordinate constraint operations, implement validation strategies"
  },
  {
    "title": "ERROR: concurrent transaction isolation conflict",
    "description": "Isolation level conflict between concurrent transactions",
    "common_causes": "Mixed isolation levels, transaction interaction issues, isolation conflicts",
    "resolution": "Standardize isolation levels, handle isolation conflicts, implement proper transaction design"
  },
  {
    "title": "ERROR: lock acquisition for rule execution failed",
    "description": "Cannot acquire locks for rule execution",
    "common_causes": "Rule execution conflicts, query rewrite issues, rule system locking",
    "resolution": "Optimize rule design, coordinate rule execution, implement rule locking strategy"
  },
  {
    "title": "ERROR: concurrent connection limit lock conflict",
    "description": "Lock conflict related to connection limits",
    "common_causes": "Connection pool conflicts, connection limit enforcement, session management issues",
    "resolution": "Optimize connection management, configure connection limits, implement connection pooling"
  },
  {
    "title": "ERROR: lock acquisition during WAL archiving failed",
    "description": "Cannot acquire locks during WAL archiving",
    "common_causes": "WAL archiving conflicts, archive process locking, log management issues",
    "resolution": "Coordinate WAL archiving, optimize archive operations, implement archive locking strategy"
  },
  {
    "title": "ERROR: concurrent tablespace operation lock conflict",
    "description": "Lock conflict during tablespace operations",
    "common_causes": "Tablespace management conflicts, storage operation issues, concurrent tablespace access",
    "resolution": "Coordinate tablespace operations, optimize storage management, implement tablespace locking"
  },
  {
    "title": "ERROR: lock acquisition for inheritance operation failed",
    "description": "Cannot acquire locks for table inheritance operations",
    "common_causes": "Inheritance hierarchy conflicts, parent-child table locking, inheritance management issues",
    "resolution": "Optimize inheritance design, coordinate inheritance operations, implement inheritance locking"
  },
  {
    "title": "ERROR: concurrent role management lock conflict",
    "description": "Lock conflict during role management operations",
    "common_causes": "Role creation/modification conflicts, permission management issues, security operation locking",
    "resolution": "Coordinate role operations, optimize permission management, implement role locking strategy"
  },
  {
    "title": "ERROR: lock acquisition for publication/subscription failed",
    "description": "Cannot acquire locks for logical replication operations",
    "common_causes": "Logical replication conflicts, publication/subscription locking, replication management issues",
    "resolution": "Coordinate replication operations, optimize logical replication, implement replication locking"
  },
  {
    "title": "ERROR: concurrent database creation lock conflict",
    "description": "Lock conflict during database creation",
    "common_causes": "Database creation conflicts, template database locking, concurrent database operations",
    "resolution": "Serialize database operations, coordinate database creation, implement database locking strategy"
  },
  {
    "title": "ERROR: lock acquisition for extension loading failed",
    "description": "Cannot acquire locks for extension loading",
    "common_causes": "Extension loading conflicts, shared library locking, concurrent extension operations",
    "resolution": "Coordinate extension operations, optimize extension loading, implement extension locking"
  },
  {
    "title": "ERROR: concurrent configuration change lock conflict",
    "description": "Lock conflict during configuration changes",
    "common_causes": "Configuration modification conflicts, parameter change locking, system configuration issues",
    "resolution": "Coordinate configuration changes, implement configuration locking, handle parameter modifications"
  },
  {
    "title": "ERROR: lock acquisition for statistics collection failed",
    "description": "Cannot acquire locks for statistics collection",
    "common_causes": "Statistics collection conflicts, ANALYZE operation issues, statistics locking problems",
    "resolution": "Coordinate statistics operations, optimize ANALYZE scheduling, implement statistics locking"
  },
  {
    "title": "ERROR: concurrent large object lock conflict",
    "description": "Lock conflict during large object operations",
    "common_causes": "Large object access conflicts, BLOB/CLOB locking issues, concurrent large object operations",
    "resolution": "Optimize large object usage, coordinate large object operations, implement large object locking"
  },
  {
    "title": "ERROR: lock acquisition for cursor operation failed",
    "description": "Cannot acquire locks for cursor operations",
    "common_causes": "Cursor operation conflicts, result set locking, concurrent cursor access",
    "resolution": "Optimize cursor usage, coordinate cursor operations, implement cursor locking strategy"
  },
  {
    "title": "ERROR: concurrent savepoint lock conflict",
    "description": "Lock conflict during savepoint operations",
    "common_causes": "Savepoint management conflicts, nested transaction issues, savepoint locking problems",
    "resolution": "Optimize savepoint usage, coordinate nested transactions, implement savepoint locking"
  },
  {
    "title": "ERROR: lock acquisition for domain operation failed",
    "description": "Cannot acquire locks for domain operations",
    "common_causes": "Domain creation/modification conflicts, type system locking, domain management issues",
    "resolution": "Coordinate domain operations, optimize type management, implement domain locking strategy"
  },
  {
    "title": "ERROR: concurrent operator class lock conflict",
    "description": "Lock conflict during operator class operations",
    "common_causes": "Operator class conflicts, index method locking, operator system issues",
    "resolution": "Coordinate operator operations, optimize operator class management, implement operator locking"
  },
  {
    "title": "ERROR: lock acquisition for collation operation failed",
    "description": "Cannot acquire locks for collation operations",
    "common_causes": "Collation management conflicts, locale operation locking, collation system issues",
    "resolution": "Coordinate collation operations, optimize locale management, implement collation locking"
  },
  {
    "title": "ERROR: concurrent text search configuration lock conflict",
    "description": "Lock conflict during text search configuration",
    "common_causes": "Text search conflicts, full-text search locking, search configuration issues",
    "resolution": "Coordinate text search operations, optimize search configuration, implement search locking"
  },
  {
    "title": "ERROR: lock acquisition for conversion operation failed",
    "description": "Cannot acquire locks for encoding conversion",
    "common_causes": "Encoding conversion conflicts, character set locking, conversion operation issues",
    "resolution": "Coordinate conversion operations, optimize encoding handling, implement conversion locking"
  },
  {
    "title": "ERROR: concurrent aggregate function lock conflict",
    "description": "Lock conflict during aggregate function operations",
    "common_causes": "Aggregate function conflicts, function definition locking, aggregate system issues",
    "resolution": "Coordinate aggregate operations, optimize function management, implement aggregate locking"
  },
  {
    "title": "ERROR: lock acquisition for cast operation failed",
    "description": "Cannot acquire locks for type cast operations",
    "common_causes": "Type cast conflicts, cast definition locking, type system issues",
    "resolution": "Coordinate cast operations, optimize type system, implement cast locking strategy"
  },
  {
    "title": "ERROR: concurrent foreign data wrapper lock conflict",
    "description": "Lock conflict during foreign data wrapper operations",
    "common_causes": "FDW operation conflicts, foreign server locking, external data access issues",
    "resolution": "Coordinate FDW operations, optimize foreign data access, implement FDW locking"
  },
  {
    "title": "ERROR: lock acquisition for event trigger failed",
    "description": "Cannot acquire locks for event trigger operations",
    "common_causes": "Event trigger conflicts, DDL event locking, trigger system issues",
    "resolution": "Coordinate event triggers, optimize trigger management, implement event trigger locking"
  },
  {
    "title": "ERROR: concurrent policy lock conflict",
    "description": "Lock conflict during row-level security policy operations",
    "common_causes": "RLS policy conflicts, security policy locking, access control issues",
    "resolution": "Coordinate policy operations, optimize RLS management, implement policy locking strategy"
  },
  {
    "title": "ERROR: lock acquisition for transform operation failed",
    "description": "Cannot acquire locks for transform operations",
    "common_causes": "Transform operation conflicts, data transformation locking, transform system issues",
    "resolution": "Coordinate transform operations, optimize data transformation, implement transform locking"
  },
  {
    "title": "ERROR: concurrent access method lock conflict",
    "description": "Lock conflict during access method operations",
    "common_causes": "Access method conflicts, index method locking, storage access issues",
    "resolution": "Coordinate access method operations, optimize storage access, implement access method locking"
  },
  {
    "title": "ERROR: lock acquisition for procedural language failed",
    "description": "Cannot acquire locks for procedural language operations",
    "common_causes": "Language operation conflicts, PL language locking, language system issues",
    "resolution": "Coordinate language operations, optimize PL management, implement language locking"
  },
  {
    "title": "ERROR: concurrent subscription worker lock conflict",
    "description": "Lock conflict in logical replication worker",
    "common_causes": "Subscription worker conflicts, replication worker locking, logical replication issues",
    "resolution": "Coordinate subscription workers, optimize logical replication, implement worker locking"
  },
  {
    "title": "ERROR: lock acquisition for background worker failed",
    "description": "Cannot acquire locks for background worker operations",
    "common_causes": "Background worker conflicts, worker process locking, background task issues",
    "resolution": "Coordinate background workers, optimize worker management, implement worker locking"
  },
  {
    "title": "ERROR: concurrent parallel query lock conflict",
    "description": "Lock conflict during parallel query execution",
    "common_causes": "Parallel worker conflicts, parallel execution locking, worker coordination issues",
    "resolution": "Optimize parallel execution, coordinate parallel workers, implement parallel locking"
  },
  {
    "title": "ERROR: lock acquisition for partition pruning failed",
    "description": "Cannot acquire locks for partition pruning operations",
    "common_causes": "Partition pruning conflicts, partition management locking, pruning operation issues",
    "resolution": "Coordinate partition operations, optimize partition pruning, implement partition locking"
  },
  {
    "title": "ERROR: concurrent hash join lock conflict",
    "description": "Lock conflict during hash join operations",
    "common_causes": "Hash join conflicts, join operation locking, query execution issues",
    "resolution": "Optimize join operations, coordinate query execution, implement join locking strategy"
  },
  {
    "title": "ERROR: lock acquisition for merge join failed",
    "description": "Cannot acquire locks for merge join operations",
    "common_causes": "Merge join conflicts, sort operation locking, join execution issues",
    "resolution": "Optimize merge joins, coordinate sort operations, implement merge join locking"
  },
  {
    "title": "ERROR: concurrent nested loop lock conflict",
    "description": "Lock conflict during nested loop join",
    "common_causes": "Nested loop conflicts, join operation locking, query plan issues",
    "resolution": "Optimize nested loop joins, coordinate join operations, implement nested loop locking"
  },
  {
    "title": "ERROR: lock acquisition for window function failed",
    "description": "Cannot acquire locks for window function operations",
    "common_causes": "Window function conflicts, analytical query locking, window operation issues",
    "resolution": "Optimize window functions, coordinate analytical queries, implement window function locking"
  },
  {
    "title": "ERROR: concurrent CTE lock conflict",
    "description": "Lock conflict during Common Table Expression execution",
    "common_causes": "CTE execution conflicts, recursive query locking, CTE operation issues",
    "resolution": "Optimize CTE usage, coordinate recursive queries, implement CTE locking strategy"
  },
  {
    "title": "ERROR: lock acquisition for subquery failed",
    "description": "Cannot acquire locks for subquery operations",
    "common_causes": "Subquery conflicts, nested query locking, query execution issues",
    "resolution": "Optimize subqueries, coordinate nested queries, implement subquery locking"
  },
  {
    "title": "ERROR: concurrent bitmap scan lock conflict",
    "description": "Lock conflict during bitmap index scan",
    "common_causes": "Bitmap scan conflicts, index scan locking, scan operation issues",
    "resolution": "Optimize bitmap scans, coordinate index operations, implement bitmap scan locking"
  },
  {
    "title": "ERROR: lock acquisition for sequential scan failed",
    "description": "Cannot acquire locks for sequential scan operations",
    "common_causes": "Sequential scan conflicts, table scan locking, scan operation issues",
    "resolution": "Optimize sequential scans, coordinate table access, implement sequential scan locking"
  },
  {
    "title": "ERROR: concurrent index scan lock conflict",
    "description": "Lock conflict during index scan operations",
    "common_causes": "Index scan conflicts, index access locking, scan operation issues",
    "resolution": "Optimize index scans, coordinate index access, implement index scan locking"
  },
  {
    "title": "ERROR: lock acquisition for sort operation failed",
    "description": "Cannot acquire locks for sort operations",
    "common_causes": "Sort operation conflicts, sorting locking, memory allocation issues",
    "resolution": "Optimize sort operations, coordinate sorting, implement sort locking strategy"
  },
  {
    "title": "ERROR: concurrent hash aggregation lock conflict",
    "description": "Lock conflict during hash aggregation",
    "common_causes": "Hash aggregation conflicts, aggregation locking, memory management issues",
    "resolution": "Optimize hash aggregation, coordinate aggregation operations, implement aggregation locking"
  },
  {
    "title": "ERROR: lock acquisition for group aggregation failed",
    "description": "Cannot acquire locks for group aggregation operations",
    "common_causes": "Group aggregation conflicts, grouping locking, aggregation operation issues",
    "resolution": "Optimize group aggregation, coordinate grouping operations, implement group locking"
  },
  {
    "title": "ERROR: concurrent unique constraint lock conflict",
    "description": "Lock conflict during unique constraint validation",
    "common_causes": "Unique constraint conflicts, constraint validation locking, duplicate key issues",
    "resolution": "Optimize unique constraints, coordinate constraint validation, implement constraint locking"
  },
  {
    "title": "ERROR: lock acquisition for exclusion constraint failed",
    "description": "Cannot acquire locks for exclusion constraint operations",
    "common_causes": "Exclusion constraint conflicts, constraint validation locking, exclusion operation issues",
    "resolution": "Optimize exclusion constraints, coordinate constraint operations, implement exclusion locking"
  },
  {
    "title": "ERROR: concurrent check constraint lock conflict",
    "description": "Lock conflict during check constraint validation",
    "common_causes": "Check constraint conflicts, constraint validation locking, validation operation issues",
    "resolution": "Optimize check constraints, coordinate validation operations, implement check constraint locking"
  },
  {
    "title": "ERROR: lock acquisition for not null constraint failed",
    "description": "Cannot acquire locks for not null constraint operations",
    "common_causes": "Not null constraint conflicts, constraint validation locking, null value issues",
    "resolution": "Optimize not null constraints, coordinate validation, implement not null constraint locking"
  },
  {
    "title": "ERROR: concurrent primary key lock conflict",
    "description": "Lock conflict during primary key operations",
    "common_causes": "Primary key conflicts, key constraint locking, primary key validation issues",
    "resolution": "Optimize primary key operations, coordinate key validation, implement primary key locking"
  },
  {
    "title": "ERROR: lock acquisition for referential integrity failed",
    "description": "Cannot acquire locks for referential integrity checks",
    "common_causes": "Foreign key conflicts, referential integrity locking, constraint validation issues",
    "resolution": "Optimize referential integrity, coordinate constraint checks, implement integrity locking"
  },
  {
    "title": "ERROR: concurrent trigger cascade lock conflict",
    "description": "Lock conflict during trigger cascade operations",
    "common_causes": "Trigger cascade conflicts, cascading operation locking, trigger execution issues",
    "resolution": "Optimize trigger cascades, coordinate trigger execution, implement cascade locking"
  },
  {
    "title": "ERROR: lock acquisition for deferred constraint failed",
    "description": "Cannot acquire locks for deferred constraint validation",
    "common_causes": "Deferred constraint conflicts, constraint deferral locking, validation timing issues",
    "resolution": "Optimize deferred constraints, coordinate constraint validation, implement deferral locking"
  },
  {
    "title": "ERROR: concurrent transaction commit lock conflict",
    "description": "Lock conflict during transaction commit phase",
    "common_causes": "Commit phase conflicts, transaction finalization locking, commit operation issues",
    "resolution": "Optimize commit operations, coordinate transaction finalization, implement commit locking"
  },
  {
    "title": "ERROR: lock acquisition for transaction abort failed",
    "description": "Cannot acquire locks for transaction abort operations",
    "common_causes": "Abort operation conflicts, transaction cleanup locking, rollback issues",
    "resolution": "Optimize abort operations, coordinate transaction cleanup, implement abort locking"
  },
  {
    "title": "ERROR: concurrent shared buffer lock conflict",
    "description": "Lock conflict in shared buffer management",
    "common_causes": "Buffer management conflicts, shared buffer locking, memory management issues",
    "resolution": "Optimize buffer management, coordinate shared buffer access, implement buffer locking"
  },
  {
    "title": "ERROR: lock acquisition for WAL buffer failed",
    "description": "Cannot acquire locks for WAL buffer operations",
    "common_causes": "WAL buffer conflicts, write-ahead logging locking, log buffer issues",
    "resolution": "Optimize WAL operations, coordinate log buffer access, implement WAL buffer locking"
  },
  {
    "title": "ERROR: concurrent checkpoint lock conflict",
    "description": "Lock conflict during checkpoint operations",
    "common_causes": "Checkpoint conflicts, checkpoint process locking, system checkpoint issues",
    "resolution": "Optimize checkpoint operations, coordinate checkpoint process, implement checkpoint locking"
  },
  {
    "title": "ERROR: lock acquisition for background writer failed",
    "description": "Cannot acquire locks for background writer operations",
    "common_causes": "Background writer conflicts, writer process locking, background I/O issues",
    "resolution": "Optimize background writer, coordinate I/O operations, implement writer locking"
  },
  {
    "title": "ERROR: concurrent WAL writer lock conflict",
    "description": "Lock conflict in WAL writer process",
    "common_causes": "WAL writer conflicts, log writer locking, write-ahead logging issues",
    "resolution": "Optimize WAL writer, coordinate log writing, implement WAL writer locking"
  },
  {
    "title": "ERROR: lock acquisition for archiver process failed",
    "description": "Cannot acquire locks for archiver process operations",
    "common_causes": "Archiver process conflicts, archive operation locking, log archiving issues",
    "resolution": "Optimize archiver process, coordinate archive operations, implement archiver locking"
  },
  {
    "title": "ERROR: concurrent autovacuum launcher lock conflict",
    "description": "Lock conflict in autovacuum launcher process",
    "common_causes": "Autovacuum launcher conflicts, launcher process locking, maintenance scheduling issues",
    "resolution": "Optimize autovacuum launcher, coordinate maintenance scheduling, implement launcher locking"
  },
  {
    "title": "ERROR: lock acquisition for statistics collector failed",
    "description": "Cannot acquire locks for statistics collector operations",
    "common_causes": "Statistics collector conflicts, collector process locking, statistics collection issues",
    "resolution": "Optimize statistics collector, coordinate statistics operations, implement collector locking"
  },
  {
    "title": "ERROR: concurrent logical replication launcher lock conflict",
    "description": "Lock conflict in logical replication launcher",
    "common_causes": "Replication launcher conflicts, launcher process locking, logical replication issues",
    "resolution": "Optimize replication launcher, coordinate replication operations, implement launcher locking"
  },
  {
    "title": "ERROR: lock acquisition for parallel worker failed",
    "description": "Cannot acquire locks for parallel worker operations",
    "common_causes": "Parallel worker conflicts, worker process locking, parallel execution issues",
    "resolution": "Optimize parallel workers, coordinate parallel execution, implement worker locking"
  },
  {
    "title": "ERROR: concurrent connection pooler lock conflict",
    "description": "Lock conflict in connection pooling system",
    "common_causes": "Connection pooler conflicts, pool management locking, connection management issues",
    "resolution": "Optimize connection pooling, coordinate pool operations, implement pooler locking"
  },
  {
    "title": "ERROR: lock acquisition for session management failed",
    "description": "Cannot acquire locks for session management operations",
    "common_causes": "Session management conflicts, session locking, connection handling issues",
    "resolution": "Optimize session management, coordinate session operations, implement session locking"
  },
  {
    "title": "ERROR: concurrent memory context lock conflict",
    "description": "Lock conflict in memory context management",
    "common_causes": "Memory context conflicts, memory management locking, allocation issues",
    "resolution": "Optimize memory management, coordinate memory operations, implement memory context locking"
  },
  {
    "title": "ERROR: lock acquisition for resource owner failed",
    "description": "Cannot acquire locks for resource owner operations",
    "common_causes": "Resource owner conflicts, resource management locking, resource tracking issues",
    "resolution": "Optimize resource management, coordinate resource operations, implement resource owner locking"
  },
  {
    "title": "ERROR: concurrent signal handler lock conflict",
    "description": "Lock conflict in signal handling system",
    "common_causes": "Signal handler conflicts, signal processing locking, interrupt handling issues",
    "resolution": "Optimize signal handling, coordinate signal processing, implement signal handler locking"
  },
  {
    "title": "ERROR: lock acquisition for error handling failed",
    "description": "Cannot acquire locks for error handling operations",
    "common_causes": "Error handling conflicts, error processing locking, exception handling issues",
    "resolution": "Optimize error handling, coordinate error processing, implement error handling locking"
  },
  {
    "title": "ERROR: concurrent logging system lock conflict",
    "description": "Lock conflict in logging system operations",
    "common_causes": "Logging system conflicts, log processing locking, logging infrastructure issues",
    "resolution": "Optimize logging system, coordinate log operations, implement logging system locking"
  },
  {
    "title": "ERROR: lock acquisition for configuration reload failed",
    "description": "Cannot acquire locks for configuration reload operations",
    "common_causes": "Configuration reload conflicts, config management locking, parameter reload issues",
    "resolution": "Optimize configuration reload, coordinate config operations, implement reload locking"
  },
  {
    "title": "ERROR: concurrent system catalog lock conflict",
    "description": "Lock conflict in system catalog operations",
    "common_causes": "System catalog conflicts, metadata locking, catalog management issues",
    "resolution": "Optimize catalog operations, coordinate metadata access, implement catalog locking"
  },
  {
    "title": "ERROR: lock acquisition for cache invalidation failed",
    "description": "Cannot acquire locks for cache invalidation operations",
    "common_causes": "Cache invalidation conflicts, cache management locking, invalidation process issues",
    "resolution": "Optimize cache invalidation, coordinate cache operations, implement invalidation locking"
  },
  {
    "title": "ERROR: concurrent shared memory initialization lock conflict",
    "description": "Lock conflict during shared memory initialization",
    "common_causes": "Shared memory init conflicts, initialization locking, startup process issues",
    "resolution": "Optimize shared memory init, coordinate initialization, implement init locking"
  },
  {
    "title": "ERROR: lock acquisition for process startup failed",
    "description": "Cannot acquire locks for process startup operations",
    "common_causes": "Process startup conflicts, startup sequence locking, initialization issues",
    "resolution": "Optimize process startup, coordinate startup sequence, implement startup locking"
  },
  {
    "title": "ERROR: concurrent process termination lock conflict",
    "description": "Lock conflict during process termination",
    "common_causes": "Process termination conflicts, shutdown sequence locking, cleanup issues",
    "resolution": "Optimize process termination, coordinate shutdown sequence, implement termination locking"
  }
);