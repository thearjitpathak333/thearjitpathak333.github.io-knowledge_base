// Auto-generated from performance-tuning.json
window.performance_tuning = [
  {
    "title": "shared_buffers - Memory Pool",
    "definition": "shared_buffers is PostgreSQL's main memory pool that caches frequently accessed data pages in RAM, reducing disk I/O operations and significantly improving query performance.",
    "key_concepts": "This parameter controls the amount of memory allocated for shared memory buffers used by all PostgreSQL processes. It acts as a cache between the database and disk storage, storing recently accessed data pages, index pages, and other database objects in memory for faster retrieval.",
    "performance_impact": "Properly configured shared_buffers can dramatically improve database performance by reducing disk reads. However, setting it too high can cause memory pressure and reduce performance due to increased overhead in buffer management.",
    "pg_settings_sample": "SELECT name, setting, unit, context, short_desc FROM pg_settings WHERE name = 'shared_buffers';",
    "tuning_formula": "For dedicated database servers: 25% of total RAM. For mixed workload servers: 15-20% of total RAM. Never exceed 40% of total system memory to avoid memory pressure.",
    "enterprise_values": "Small systems (8GB RAM): 2GB, Medium systems (32GB RAM): 8GB, Large systems (128GB RAM): 32GB, Enterprise systems (512GB RAM): 128GB",
    "reference_link": "https://www.postgresql.org/docs/current/runtime-config-resource.html#GUC-SHARED-BUFFERS"
  },
  {
    "title": "work_mem - Per-query Buffer",
    "definition": "work_mem specifies the amount of memory allocated for each query operation such as sorting, hash joins, and other complex operations before writing temporary data to disk.",
    "key_concepts": "This parameter controls memory allocation per operation, not per query. A single complex query may use multiple work_mem allocations for different operations (sorts, joins, aggregations). Each backend process can use multiple work_mem buffers simultaneously.",
    "performance_impact": "Adequate work_mem prevents expensive disk-based operations by keeping intermediate results in memory. Too low values cause frequent disk spills, while too high values can lead to memory exhaustion with concurrent queries.",
    "pg_settings_sample": "SELECT name, setting, unit, context, short_desc FROM pg_settings WHERE name = 'work_mem';",
    "tuning_formula": "Formula: (Total RAM - shared_buffers - OS overhead) / (max_connections * average_operations_per_query). Start with 4MB and adjust based on query complexity and concurrency.",
    "enterprise_values": "OLTP systems: 4-16MB, Data warehouse: 256MB-1GB, Analytics workloads: 512MB-2GB, Reporting systems: 128-512MB",
    "reference_link": "https://www.postgresql.org/docs/current/runtime-config-resource.html#GUC-WORK-MEM"
  },
  {
    "title": "effective_cache_size - OS File Cache Hint",
    "definition": "effective_cache_size provides the PostgreSQL query planner with an estimate of how much memory is available for disk caching by the operating system and within the database itself.",
    "key_concepts": "This parameter doesn't allocate memory but informs the query planner about available cache memory for making better execution plan decisions. It includes both PostgreSQL's shared_buffers and the operating system's file system cache.",
    "performance_impact": "Accurate effective_cache_size helps the query planner choose optimal execution plans, particularly for deciding between index scans and sequential scans. Incorrect values can lead to suboptimal query plans and poor performance.",
    "pg_settings_sample": "SELECT name, setting, unit, context, short_desc FROM pg_settings WHERE name = 'effective_cache_size';",
    "tuning_formula": "Formula: shared_buffers + (Available OS cache memory). Typically 50-75% of total system RAM for dedicated database servers, 25-50% for shared servers.",
    "enterprise_values": "Dedicated DB server (64GB RAM): 48GB, Mixed workload (32GB RAM): 16GB, Cloud instances (16GB RAM): 12GB, Development (8GB RAM): 4GB",
    "reference_link": "https://www.postgresql.org/docs/current/runtime-config-query.html#GUC-EFFECTIVE-CACHE-SIZE"
  },
  {
    "title": "autovacuum_vacuum_threshold - Vacuum Trigger Level",
    "definition": "autovacuum_vacuum_threshold sets the minimum number of updated or deleted tuples needed to trigger an autovacuum operation on a table, helping maintain database performance and prevent bloat.",
    "key_concepts": "This parameter works with autovacuum_vacuum_scale_factor to determine when autovacuum runs. The actual threshold is: autovacuum_vacuum_threshold + autovacuum_vacuum_scale_factor * number_of_tuples. Lower values mean more frequent vacuuming.",
    "performance_impact": "Proper threshold settings prevent table bloat and maintain query performance by ensuring dead tuples are cleaned up regularly. Too low values cause excessive vacuuming overhead, while too high values allow bloat accumulation.",
    "pg_settings_sample": "SELECT name, setting, unit, context, short_desc FROM pg_settings WHERE name = 'autovacuum_vacuum_threshold';",
    "tuning_formula": "For high-update tables: 25-100 tuples. For moderate-update tables: 50-200 tuples. For low-update tables: default 50 tuples. Adjust based on table size and update frequency.",
    "enterprise_values": "High-traffic OLTP: 25-50, E-commerce systems: 50-100, Data warehouses: 100-500, Reporting tables: 200-1000",
    "reference_link": "https://www.postgresql.org/docs/current/runtime-config-autovacuum.html#GUC-AUTOVACUUM-VACUUM-THRESHOLD"
  }
];