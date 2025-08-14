// Auto-generated from extensions-guide.json
window.extensions_guide = [
  {
    "title": "What are PostgreSQL Extensions?",
    "overview": "PostgreSQL extensions are add-on modules that extend the database's functionality beyond its core features. They provide specialized capabilities like advanced indexing, monitoring tools, data types, and functions that can be easily installed and managed.",
    "key_features": "Extensions are packaged as reusable modules, can be installed per database, provide version control and dependency management, and integrate seamlessly with PostgreSQL's SQL interface. They extend functionality without modifying core database code.",
    "use_cases": "Use extensions for specialized data types (JSON, arrays, geometric), advanced indexing (GIN, GiST), monitoring and statistics, machine learning and AI workloads, text search, and custom functions that aren't available in standard PostgreSQL."
  },
  {
    "title": "pg_stat_statements - Query Monitoring",
    "definition": "pg_stat_statements tracks execution statistics of all SQL statements executed by a server, providing detailed performance metrics for query optimization and monitoring.",
    "key_concepts": "Collects statistics on query execution time, call frequency, I/O operations, and resource usage. Normalizes similar queries by replacing constants with placeholders. Essential for identifying slow queries and performance bottlenecks.",
    "performance_impact": "Minimal overhead (typically <5%) while providing invaluable insights into query performance. Helps identify the most resource-intensive queries and optimization opportunities.",
    "example_queries": [
      {
        "description": "Install pg_stat_statements extension",
        "query": "CREATE EXTENSION pg_stat_statements;"
      },
      {
        "description": "View top 10 slowest queries by total execution time",
        "query": "SELECT query, calls, total_exec_time, mean_exec_time, rows\nFROM pg_stat_statements\nORDER BY total_exec_time DESC\nLIMIT 10;"
      },
      {
        "description": "Find queries with highest I/O operations",
        "query": "SELECT query, calls, shared_blks_read, shared_blks_written,\n       (shared_blks_read + shared_blks_written) as total_io\nFROM pg_stat_statements\nORDER BY total_io DESC\nLIMIT 10;"
      },
      {
        "description": "Reset statistics (useful for focused monitoring periods)",
        "query": "SELECT pg_stat_statements_reset();"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/pgstatstatements.html"
  },
  {
    "title": "pgvector - AI/ML Vector Search",
    "definition": "pgvector adds vector data types and similarity search capabilities to PostgreSQL, enabling AI/ML applications like semantic search, recommendation systems, and similarity matching.",
    "key_concepts": "Provides vector data type for storing embeddings, supports various distance functions (L2, inner product, cosine), includes specialized indexes (IVFFlat, HNSW) for fast similarity search, and integrates with machine learning workflows.",
    "performance_impact": "Excellent performance for similarity search with proper indexing. HNSW indexes provide sub-linear search time. Memory usage scales with vector dimensions and dataset size.",
    "example_queries": [
      {
        "description": "Install pgvector extension",
        "query": "CREATE EXTENSION vector;"
      },
      {
        "description": "Create table with vector column for embeddings",
        "query": "CREATE TABLE documents (\n  id SERIAL PRIMARY KEY,\n  title TEXT,\n  embedding vector(1536)\n);"
      },
      {
        "description": "Create HNSW index for fast similarity search",
        "query": "CREATE INDEX ON documents USING hnsw (embedding vector_cosine_ops);"
      },
      {
        "description": "Find similar documents using cosine similarity",
        "query": "SELECT title, embedding <=> '[0.1,0.2,0.3,...]'::vector AS distance\nFROM documents\nORDER BY embedding <=> '[0.1,0.2,0.3,...]'::vector\nLIMIT 5;"
      },
      {
        "description": "Insert document with embedding vector",
        "query": "INSERT INTO documents (title, embedding)\nVALUES ('Sample Document', '[0.1,0.2,0.3,0.4,0.5]'::vector);"
      }
    ],
    "reference_link": "https://github.com/pgvector/pgvector"
  },
  {
    "title": "pg_trgm - Similarity Index",
    "definition": "pg_trgm provides trigram-based text similarity and fast text search capabilities, enabling fuzzy string matching and similarity scoring for text data.",
    "key_concepts": "Uses trigrams (3-character substrings) to measure text similarity, supports GIN and GiST indexes for fast similarity searches, provides similarity operators and functions, and enables efficient LIKE pattern matching.",
    "performance_impact": "Dramatically improves performance of similarity searches and pattern matching. GIN indexes on trigrams can make fuzzy searches orders of magnitude faster than sequential scans.",
    "example_queries": [
      {
        "description": "Install pg_trgm extension",
        "query": "CREATE EXTENSION pg_trgm;"
      },
      {
        "description": "Create GIN index for fast similarity search",
        "query": "CREATE INDEX idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);"
      },
      {
        "description": "Find similar product names with similarity threshold",
        "query": "SELECT name, similarity(name, 'iPhone') AS sim\nFROM products\nWHERE similarity(name, 'iPhone') > 0.3\nORDER BY sim DESC;"
      },
      {
        "description": "Fast fuzzy search using trigram matching",
        "query": "SELECT * FROM products\nWHERE name % 'PostgreSQL'  -- % operator for similarity\nORDER BY similarity(name, 'PostgreSQL') DESC;"
      },
      {
        "description": "Efficient LIKE queries with trigram index",
        "query": "SELECT * FROM products\nWHERE name ILIKE '%postgres%';"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/pgtrgm.html"
  },
  {
    "title": "pg_partman - Automatic Partitioning",
    "definition": "pg_partman provides automated partition management for PostgreSQL, handling partition creation, maintenance, and cleanup for time-based and serial-based partitioning schemes.",
    "key_concepts": "Automates partition creation and maintenance, supports time-based and serial-based partitioning, provides background worker for automatic maintenance, handles partition pruning and cleanup, and includes monitoring views for partition health.",
    "performance_impact": "Significantly improves query performance on large tables by enabling partition pruning. Reduces maintenance overhead through automation. Query performance scales better with proper partition key selection.",
    "example_queries": [
      {
        "description": "Install pg_partman extension",
        "query": "CREATE EXTENSION pg_partman;"
      },
      {
        "description": "Create partitioned table for time-based data",
        "query": "CREATE TABLE sales_data (\n  id SERIAL,\n  sale_date DATE NOT NULL,\n  amount DECIMAL,\n  customer_id INTEGER\n) PARTITION BY RANGE (sale_date);"
      },
      {
        "description": "Set up automatic monthly partitioning",
        "query": "SELECT partman.create_parent(\n  p_parent_table => 'public.sales_data',\n  p_control => 'sale_date',\n  p_type => 'range',\n  p_interval => 'monthly'\n);"
      },
      {
        "description": "Monitor partition status and maintenance",
        "query": "SELECT schemaname, tablename, partition_interval, \n       last_partition, next_partition_name\nFROM partman.part_config;"
      },
      {
        "description": "Run partition maintenance manually",
        "query": "SELECT partman.run_maintenance('public.sales_data');"
      }
    ],
    "reference_link": "https://github.com/pgpartman/pg_partman"
  },
  {
    "title": "hypopg - Hypothetical Indexes for Planning",
    "definition": "hypopg allows creation of hypothetical indexes that exist only in memory for query planning purposes, enabling index impact analysis without the overhead of actually creating physical indexes.",
    "key_concepts": "Creates virtual indexes visible only to the query planner, enables testing index effectiveness without storage overhead, helps with index design and optimization decisions, and provides cost estimation for potential indexes.",
    "performance_impact": "Zero storage overhead as indexes exist only in memory. Minimal performance impact during planning. Invaluable for index optimization and capacity planning without affecting production workloads.",
    "example_queries": [
      {
        "description": "Install hypopg extension",
        "query": "CREATE EXTENSION hypopg;"
      },
      {
        "description": "Create hypothetical index for testing",
        "query": "SELECT hypopg_create_index('CREATE INDEX ON orders (customer_id, order_date)');"
      },
      {
        "description": "Test query performance with hypothetical index",
        "query": "EXPLAIN (ANALYZE, BUFFERS) \nSELECT * FROM orders \nWHERE customer_id = 123 AND order_date >= '2024-01-01';"
      },
      {
        "description": "List all hypothetical indexes",
        "query": "SELECT indexname, indexdef FROM hypopg();"
      },
      {
        "description": "Remove specific hypothetical index",
        "query": "SELECT hypopg_drop_index(indexid) FROM hypopg() WHERE indexname = 'btree_orders_customer_id_order_date';"
      },
      {
        "description": "Remove all hypothetical indexes",
        "query": "SELECT hypopg_reset();"
      }
    ],
    "reference_link": "https://github.com/HypoPG/hypopg"
  },
  {
    "title": "Extension Management Best Practices",
    "overview": "Proper extension management ensures optimal performance, security, and maintainability of your PostgreSQL database while leveraging extended functionality effectively.",
    "key_features": "Version control for extensions, dependency management, security considerations, performance monitoring, and upgrade strategies. Proper planning prevents conflicts and ensures smooth operations.",
    "use_cases": "Development environments for testing new extensions, production deployment strategies, monitoring extension performance impact, managing extension dependencies, and planning extension upgrades during maintenance windows.",
    "example_queries": [
      {
        "description": "List all installed extensions with versions",
        "query": "SELECT extname, extversion, extrelocatable, extnamespace::regnamespace\nFROM pg_extension\nORDER BY extname;"
      },
      {
        "description": "Check available extension versions",
        "query": "SELECT name, default_version, installed_version, comment\nFROM pg_available_extensions\nWHERE name IN ('pg_stat_statements', 'pgvector', 'pg_trgm')\nORDER BY name;"
      },
      {
        "description": "Update extension to latest version",
        "query": "ALTER EXTENSION pg_stat_statements UPDATE;"
      },
      {
        "description": "Drop extension (removes all objects)",
        "query": "DROP EXTENSION IF EXISTS extension_name CASCADE;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/extend-extensions.html"
  }
];