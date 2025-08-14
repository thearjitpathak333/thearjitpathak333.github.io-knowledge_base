// Auto-generated from categories.json
window.categories = {
  "dashboard": {
    "title": "Dashboard",
    "intro": "Overview of PostgreSQL knowledge base with metrics and quick access to common issues."
  },
  "glossary": {
    "title": "Glossary",
    "intro": "This section provides definitions for common PostgreSQL terms and concepts.",
    "dataFile": "glossary.json"
  },
  "postgresql-installation-guide": {
    "title": "Installation Guide",
    "intro": "This guide covers the steps for installing PostgreSQL on various operating systems.",
    "dataFile": "installation.json"
  },
  "system-catalog-tables": {
    "title": "System Catalog Tables",
    "intro": "PostgreSQL maintains a set of system catalog tables that store metadata about the database objects (tables, columns, indexes, functions, etc.) and their properties. These tables are crucial for the database's internal operations and can be queried by users to gain insights into the database structure.",
    "dataFile": "catalog.json"
  },
  "architecture": {
    "title": "Architecture",
    "intro": "Understanding PostgreSQL's multi-layered architecture including logical components, physical storage, background processes, and concurrency control mechanisms.",
    "dataFile": "postgresql-architecture.json"
  },
  "acid-properties": {
    "title": "ACID Properties",
    "intro": "ACID (Atomicity, Consistency, Isolation, Durability) properties ensure database transactions are processed reliably. This section explores how PostgreSQL implements ACID compliance and their practical applications in business scenarios.",
    "dataFile": "acid-properties.json"
  },
  "mvcc": {
    "title": "MVCC",
    "intro": "Multi-Version Concurrency Control (MVCC) is PostgreSQL's approach to handling concurrent transactions without locking readers. This section covers what MVCC is, how it works, its benefits for high-concurrency applications, and specific business use cases where MVCC provides significant advantages.",
    "dataFile": "mvcc.json"
  },
  "transaction-wraparound": {
    "title": "Transaction Wraparound",
    "intro": "Transaction wraparound is a critical PostgreSQL maintenance issue that occurs when the database approaches the limit of available transaction IDs (XIDs). This section covers wraparound fundamentals, prevention strategies, monitoring techniques, emergency recovery procedures, and best practices for maintaining database availability in high-transaction environments.",
    "dataFile": "transaction-wraparound.json"
  },
  "oltp-vs-olap": {
    "title": "OLTP vs OLAP",
    "intro": "Understanding the fundamental differences between Online Transaction Processing (OLTP) and Online Analytical Processing (OLAP) systems. This comprehensive guide covers system design principles, query patterns, performance characteristics, indexing strategies, and configuration considerations for both approaches, including hybrid HTAP implementations.",
    "dataFile": "oltp-vs-olap.json"
  },
  "connection-errors": {
    "title": "Connection & Authentication",
    "intro": "This section addresses common issues related to connecting to PostgreSQL and authentication failures.",
    "dataFile": "connection-errors.json"
  },
  "query-performance": {
    "title": "Query Performance Issues",
    "intro": "Common problems related to slow queries, high CPU usage, and query optimization challenges.",
    "dataFile": "query-performance.json"
  },
  "locks-deadlocks": {
    "title": "Locking & Concurrency",
    "intro": "Issues related to database locking, deadlocks, and transaction conflicts that can block operations.",
    "dataFile": "locks-deadlocks.json"
  },
  "memory-resources": {
    "title": "Memory & Resource Issues",
    "intro": "Problems related to memory allocation, connection limits, and system resource constraints.",
    "dataFile": "memory-resources.json"
  },
  "backup-recovery": {
    "title": "Backup & Recovery",
    "intro": "Common issues encountered during backup operations, WAL archiving, and database recovery procedures.",
    "dataFile": "backup-recovery.json"
  },
  "replication-issues": {
    "title": "Replication Issues",
    "intro": "Problems with streaming replication, standby servers, and replication lag management.",
    "dataFile": "replication-issues.json"
  },
  "configuration-tuning": {
    "title": "Configuration & Tuning",
    "intro": "Issues related to PostgreSQL configuration, parameter tuning, and performance optimization settings.",
    "dataFile": "configuration-tuning.json"
  },
  "permissions-roles": {
    "title": "Permissions & Roles",
    "intro": "Access control problems, role management issues, and permission-related errors.",
    "dataFile": "permissions-roles.json"
  },
  "data-corruption": {
    "title": "Data Corruption & Integrity",
    "intro": "Issues related to data corruption, page errors, and database integrity problems.",
    "dataFile": "data-corruption.json"
  },
  "extension-errors": {
    "title": "Extension Errors",
    "intro": "Problems with PostgreSQL extensions, library loading, and extension management.",
    "dataFile": "extension-errors.json"
  },
  "indexes": {
    "title": "Indexes",
    "intro": "Database indexes are specialized data structures that improve query performance by creating shortcuts to data. In PostgreSQL, indexes are crucial for fast data retrieval, supporting various types including B-tree, Hash, GiST, SP-GiST, GIN, and BRIN. They accelerate SELECT operations, enforce uniqueness constraints, and support foreign key relationships. However, indexes require maintenance overhead during INSERT, UPDATE, and DELETE operations. This section covers index types, their characteristics, use cases, and best practices for different data types and query patterns.",
    "dataFile": "indexes-knowledge.json"
  },
  "joins": {
    "title": "Joins",
    "intro": "JOIN operations are fundamental to relational databases, allowing you to combine data from multiple tables based on related columns. PostgreSQL supports various join types including INNER JOIN, LEFT/RIGHT/FULL OUTER JOIN, CROSS JOIN, and specialized joins like LATERAL and semi/anti-joins. The query planner chooses from different join algorithms (nested loop, hash join, sort-merge join) based on data characteristics and available indexes. This section explains different join types, their behavior, performance characteristics, and when to use each type effectively.",
    "dataFile": "joins-knowledge.json"
  },
  "full-text-search": {
    "title": "Full Text Search",
    "intro": "Full Text Search (FTS) in PostgreSQL provides powerful capabilities for searching text content within your database. Unlike simple pattern matching, FTS offers sophisticated text analysis, ranking, stemming, and relevance scoring. This section covers FTS data types, indexing strategies, query techniques, performance optimization, and real-world business applications including e-commerce search, content management, and knowledge bases.",
    "dataFile": "full-text-search.json"
  },
  "extensions-guide": {
    "title": "Extensions Guide",
    "intro": "PostgreSQL extensions provide powerful add-on functionality beyond the core database features. This guide covers essential extensions including pg_stat_statements for query monitoring, pgvector for AI/ML vector search, pg_trgm for similarity matching, pg_partman for automatic partitioning, and hypopg for hypothetical index testing. Learn installation, usage, monitoring, and performance considerations for each extension.",
    "dataFile": "extensions-guide.json"
  },
  "performance-tuning": {
    "title": "Performance Tuning",
    "intro": "PostgreSQL performance tuning involves configuring key parameters that control memory allocation, caching behavior, and maintenance operations. This section covers essential tuning parameters including shared_buffers for memory pooling, work_mem for per-query operations, effective_cache_size for query planning optimization, and autovacuum_vacuum_threshold for maintenance scheduling. Learn proper configuration formulas and real-world enterprise values for optimal database performance.",
    "dataFile": "performance-tuning.json"
  },
  "monitoring-templates": {
    "title": "Monitoring Templates",
    "intro": "Essential PostgreSQL monitoring queries and templates for database health assessment, performance analysis, and proactive maintenance. This section provides ready-to-use SQL queries for monitoring long-running queries, wait events, lock contention, dead tuples, and disk usage patterns. Each template includes detailed explanations, performance impact analysis, and business use cases to help database administrators maintain optimal system performance.",
    "dataFile": "monitoring-templates.json"
  },
  "index-errors": {
    "title": "Index Errors",
    "intro": "Issues related to index creation, maintenance, performance, and optimization in PostgreSQL.",
    "dataFile": "indexes.json"
  },
  "join-errors": {
    "title": "Join Errors",
    "intro": "Problems with JOIN operations, query optimization, and performance issues in table relationships.",
    "dataFile": "joins.json"
  },
  "postgresql-cloud": {
    "title": "PostgreSQL with Cloud",
    "intro": "Comprehensive guide to deploying and managing PostgreSQL in cloud environments. This section covers cloud deployment strategies, major cloud providers (AWS RDS, Google Cloud SQL, Azure Database), multi-cloud architectures, cloud-native features, security, cost optimization, and disaster recovery. Learn how to leverage cloud services for scalable, reliable, and cost-effective PostgreSQL deployments.",
    "dataFile": "postgresql-cloud.json"
  },
  "postgres-business-use-cases": {
    "title": "Postgres Business Use Cases",
    "intro": "Real-world business applications and use cases where PostgreSQL excels as a database solution. This section explores industry-specific implementations including e-commerce, financial services, healthcare, content management, IoT, analytics, and GIS applications. Learn how PostgreSQL's features align with business requirements and see practical examples of complex queries and system architectures.",
    "dataFile": "postgres-business-use-cases.json"
  }
};
