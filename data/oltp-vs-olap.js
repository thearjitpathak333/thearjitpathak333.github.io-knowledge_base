// Auto-generated from oltp-vs-olap.json
window.oltp_vs_olap = [
  {
    "title": "OLTP vs OLAP Overview",
    "overview": "OLTP (Online Transaction Processing) and OLAP (Online Analytical Processing) represent two fundamental approaches to database design and usage. OLTP systems handle day-to-day operational transactions with high concurrency and low latency, while OLAP systems support complex analytical queries and business intelligence operations on large datasets.",
    "key_features": "OLTP focuses on transaction integrity, normalization, and real-time processing of business operations. OLAP emphasizes data aggregation, dimensional modeling, and complex analytical queries across historical data. PostgreSQL can serve both purposes with appropriate design and configuration.",
    "use_cases": "OLTP: E-commerce transactions, banking systems, inventory management, CRM systems. OLAP: Business intelligence, data warehousing, financial reporting, trend analysis, decision support systems."
  },
  {
    "title": "OLTP (Online Transaction Processing)",
    "definition": "OLTP systems are designed to handle high volumes of short, atomic transactions in real-time. They support the day-to-day operations of an organization by processing individual business transactions quickly and reliably.",
    "key_concepts": "OLTP systems prioritize ACID compliance, data normalization, concurrent user support, and fast response times. They typically use normalized database schemas to minimize data redundancy and ensure consistency across frequent INSERT, UPDATE, and DELETE operations.",
    "performance_impact": "OLTP systems require optimized indexing for primary key lookups, efficient transaction logging, and careful memory management for high concurrency. Performance is measured by transactions per second (TPS) and response time.",
    "business_use_cases": "Order processing systems, point-of-sale terminals, banking transactions, airline reservations, inventory tracking, customer relationship management, and any system requiring real-time transaction processing with data integrity guarantees.",
    "example_queries": [
      {
        "description": "Typical OLTP transaction - processing a customer order",
        "query": "BEGIN;\n-- Insert new order\nINSERT INTO orders (customer_id, order_date, total_amount, status)\nVALUES (12345, NOW(), 299.99, 'PENDING');\n\n-- Insert order items\nINSERT INTO order_items (order_id, product_id, quantity, unit_price)\nVALUES (currval('orders_order_id_seq'), 'PROD001', 2, 149.99);\n\n-- Update inventory\nUPDATE products \nSET stock_quantity = stock_quantity - 2 \nWHERE product_id = 'PROD001' AND stock_quantity >= 2;\n\n-- Update customer account\nUPDATE customers \nSET last_order_date = NOW(), total_orders = total_orders + 1 \nWHERE customer_id = 12345;\n\nCOMMIT;"
      },
      {
        "description": "OLTP query - customer account lookup",
        "query": "SELECT c.customer_id, c.first_name, c.last_name, c.email,\n       c.account_balance, c.last_login_date\nFROM customers c\nWHERE c.customer_id = 12345;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
  },
  {
    "title": "OLAP (Online Analytical Processing)",
    "definition": "OLAP systems are designed for complex analytical queries and business intelligence operations. They support decision-making by providing fast access to aggregated data across multiple dimensions and time periods.",
    "key_concepts": "OLAP systems use dimensional modeling with fact and dimension tables, denormalized schemas for query performance, and specialized indexing strategies. They often employ star or snowflake schemas and support complex aggregations, grouping, and analytical functions.",
    "performance_impact": "OLAP queries are typically read-heavy with complex JOINs and aggregations. Performance optimization focuses on columnar storage, materialized views, partitioning, and specialized indexes like bitmap indexes for low-cardinality data.",
    "business_use_cases": "Sales reporting and analysis, financial consolidation, customer behavior analysis, market research, performance dashboards, trend analysis, forecasting, and strategic business planning requiring historical data analysis.",
    "example_queries": [
      {
        "description": "OLAP query - sales analysis by region and time period",
        "query": "SELECT \n    r.region_name,\n    DATE_TRUNC('month', o.order_date) as month,\n    COUNT(*) as total_orders,\n    SUM(o.total_amount) as total_revenue,\n    AVG(o.total_amount) as avg_order_value,\n    COUNT(DISTINCT o.customer_id) as unique_customers\nFROM orders o\nJOIN customers c ON o.customer_id = c.customer_id\nJOIN regions r ON c.region_id = r.region_id\nWHERE o.order_date >= '2023-01-01'\nGROUP BY r.region_name, DATE_TRUNC('month', o.order_date)\nORDER BY month, total_revenue DESC;"
      },
      {
        "description": "OLAP query - product performance analysis with window functions",
        "query": "SELECT \n    p.product_name,\n    p.category,\n    SUM(oi.quantity * oi.unit_price) as total_revenue,\n    COUNT(*) as total_orders,\n    RANK() OVER (PARTITION BY p.category ORDER BY SUM(oi.quantity * oi.unit_price) DESC) as category_rank,\n    LAG(SUM(oi.quantity * oi.unit_price)) OVER (ORDER BY SUM(oi.quantity * oi.unit_price) DESC) as prev_product_revenue\nFROM products p\nJOIN order_items oi ON p.product_id = oi.product_id\nJOIN orders o ON oi.order_id = o.order_id\nWHERE o.order_date >= CURRENT_DATE - INTERVAL '12 months'\nGROUP BY p.product_id, p.product_name, p.category\nHAVING SUM(oi.quantity * oi.unit_price) > 10000\nORDER BY total_revenue DESC;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/queries-table-expressions.html"
  },
  {
    "title": "Key Differences: Data Structure and Schema Design",
    "definition": "OLTP and OLAP systems use fundamentally different approaches to data organization. OLTP systems prioritize normalization to eliminate redundancy and ensure consistency, while OLAP systems often use denormalized structures optimized for analytical queries.",
    "key_concepts": "OLTP uses highly normalized schemas (3NF or higher) with many small tables connected by foreign keys. OLAP typically uses dimensional modeling with star or snowflake schemas, featuring large fact tables surrounded by smaller dimension tables.",
    "performance_impact": "OLTP normalization reduces storage requirements and maintains consistency but requires more JOINs for complex queries. OLAP denormalization increases storage but dramatically improves query performance for analytical workloads.",
    "business_use_cases": "OLTP schema design supports transactional integrity for operational systems. OLAP schema design enables fast aggregation and reporting for business intelligence, making complex analytical queries feasible for decision support.",
    "example_queries": [
      {
        "description": "OLTP normalized schema example",
        "query": "-- OLTP: Highly normalized structure\nCREATE TABLE customers (\n    customer_id SERIAL PRIMARY KEY,\n    first_name VARCHAR(50),\n    last_name VARCHAR(50),\n    email VARCHAR(100) UNIQUE\n);\n\nCREATE TABLE addresses (\n    address_id SERIAL PRIMARY KEY,\n    customer_id INTEGER REFERENCES customers(customer_id),\n    street VARCHAR(100),\n    city VARCHAR(50),\n    state VARCHAR(50),\n    zip_code VARCHAR(10)\n);\n\nCREATE TABLE orders (\n    order_id SERIAL PRIMARY KEY,\n    customer_id INTEGER REFERENCES customers(customer_id),\n    order_date TIMESTAMP DEFAULT NOW(),\n    total_amount DECIMAL(10,2)\n);"
      },
      {
        "description": "OLAP dimensional schema example",
        "query": "-- OLAP: Star schema with fact and dimension tables\nCREATE TABLE dim_customer (\n    customer_key SERIAL PRIMARY KEY,\n    customer_id INTEGER,\n    customer_name VARCHAR(100),\n    customer_segment VARCHAR(50),\n    region VARCHAR(50),\n    country VARCHAR(50)\n);\n\nCREATE TABLE dim_product (\n    product_key SERIAL PRIMARY KEY,\n    product_id VARCHAR(20),\n    product_name VARCHAR(100),\n    category VARCHAR(50),\n    subcategory VARCHAR(50),\n    brand VARCHAR(50)\n);\n\nCREATE TABLE fact_sales (\n    sale_key SERIAL PRIMARY KEY,\n    customer_key INTEGER REFERENCES dim_customer(customer_key),\n    product_key INTEGER REFERENCES dim_product(product_key),\n    date_key INTEGER,\n    quantity INTEGER,\n    unit_price DECIMAL(10,2),\n    total_amount DECIMAL(12,2),\n    discount_amount DECIMAL(10,2)\n);"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/ddl.html"
  },
  {
    "title": "Query Patterns and Performance Characteristics",
    "definition": "OLTP and OLAP systems exhibit distinctly different query patterns. OLTP queries are typically simple, fast, and affect small numbers of rows, while OLAP queries are complex, longer-running, and process large datasets for analytical insights.",
    "key_concepts": "OLTP queries focus on individual records or small sets with primary key lookups, simple JOINs, and frequent DML operations. OLAP queries emphasize aggregations, complex JOINs across multiple tables, window functions, and read-heavy workloads with minimal updates.",
    "performance_impact": "OLTP requires B-tree indexes on primary keys and foreign keys, optimized for point lookups and range scans. OLAP benefits from specialized indexes, materialized views, partitioning, and query optimization for large-scale aggregations.",
    "business_use_cases": "OLTP query patterns support real-time business operations requiring immediate responses. OLAP query patterns enable strategic analysis, reporting, and business intelligence that inform long-term decision making.",
    "example_queries": [
      {
        "description": "OLTP query pattern - simple point lookup",
        "query": "-- OLTP: Fast point lookup for customer details\nSELECT customer_id, first_name, last_name, account_balance\nFROM customers \nWHERE customer_id = 12345;\n\n-- OLTP: Simple transaction update\nUPDATE accounts \nSET balance = balance - 100.00, last_transaction = NOW()\nWHERE account_id = 'ACC001' AND balance >= 100.00;"
      },
      {
        "description": "OLAP query pattern - complex analytical query",
        "query": "-- OLAP: Complex analytical query with multiple aggregations\nWITH monthly_sales AS (\n    SELECT \n        DATE_TRUNC('month', order_date) as month,\n        customer_segment,\n        product_category,\n        SUM(total_amount) as revenue,\n        COUNT(*) as order_count,\n        COUNT(DISTINCT customer_id) as unique_customers\n    FROM fact_sales fs\n    JOIN dim_customer dc ON fs.customer_key = dc.customer_key\n    JOIN dim_product dp ON fs.product_key = dp.product_key\n    WHERE order_date >= '2023-01-01'\n    GROUP BY DATE_TRUNC('month', order_date), customer_segment, product_category\n),\nrevenue_growth AS (\n    SELECT *,\n        LAG(revenue) OVER (PARTITION BY customer_segment, product_category ORDER BY month) as prev_month_revenue,\n        (revenue - LAG(revenue) OVER (PARTITION BY customer_segment, product_category ORDER BY month)) / \n        LAG(revenue) OVER (PARTITION BY customer_segment, product_category ORDER BY month) * 100 as growth_rate\n    FROM monthly_sales\n)\nSELECT month, customer_segment, product_category, revenue, growth_rate,\n       RANK() OVER (PARTITION BY month ORDER BY revenue DESC) as revenue_rank\nFROM revenue_growth\nWHERE growth_rate IS NOT NULL\nORDER BY month, revenue DESC;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/queries.html"
  },
  {
    "title": "Indexing Strategies: OLTP vs OLAP",
    "definition": "OLTP and OLAP systems require different indexing strategies to optimize their distinct workload patterns. OLTP focuses on fast transactional access, while OLAP emphasizes efficient analytical query processing.",
    "key_concepts": "OLTP uses B-tree indexes for primary keys, foreign keys, and frequently queried columns, with careful consideration of index maintenance overhead. OLAP employs specialized indexes like partial indexes, expression indexes, and considers columnar storage approaches for analytical workloads.",
    "performance_impact": "OLTP indexing must balance query performance with transaction throughput, as indexes slow down DML operations. OLAP indexing can be more aggressive since the workload is primarily read-heavy, allowing for more comprehensive indexing strategies.",
    "business_use_cases": "OLTP indexing supports real-time operational queries with consistent performance. OLAP indexing enables complex business intelligence queries, reporting dashboards, and analytical applications that require fast access to aggregated data.",
    "example_queries": [
      {
        "description": "OLTP indexing strategy",
        "query": "-- OLTP: Primary key and foreign key indexes\nCREATE INDEX idx_orders_customer_id ON orders(customer_id);\nCREATE INDEX idx_orders_date ON orders(order_date);\nCREATE INDEX idx_order_items_order_id ON order_items(order_id);\nCREATE INDEX idx_order_items_product_id ON order_items(product_id);\n\n-- OLTP: Composite index for common query patterns\nCREATE INDEX idx_orders_customer_status ON orders(customer_id, status, order_date);\n\n-- OLTP: Unique constraint indexes\nCREATE UNIQUE INDEX idx_customers_email ON customers(email);"
      },
      {
        "description": "OLAP indexing strategy",
        "query": "-- OLAP: Indexes optimized for analytical queries\nCREATE INDEX idx_fact_sales_date_customer ON fact_sales(date_key, customer_key);\nCREATE INDEX idx_fact_sales_product_date ON fact_sales(product_key, date_key);\n\n-- OLAP: Partial indexes for common filters\nCREATE INDEX idx_fact_sales_recent ON fact_sales(date_key, total_amount) \nWHERE date_key >= 20230101;\n\n-- OLAP: Expression indexes for calculated fields\nCREATE INDEX idx_fact_sales_profit_margin ON fact_sales((total_amount - cost_amount) / total_amount)\nWHERE total_amount > 0;\n\n-- OLAP: GIN indexes for array and JSON data\nCREATE INDEX idx_customer_attributes_gin ON dim_customer USING GIN(attributes)\nWHERE attributes IS NOT NULL;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/indexes.html"
  },
  {
    "title": "Concurrency and Transaction Management",
    "definition": "OLTP and OLAP systems have vastly different concurrency requirements and transaction patterns. OLTP demands high concurrency with many short transactions, while OLAP typically involves fewer, longer-running analytical queries.",
    "key_concepts": "OLTP systems require careful lock management, deadlock prevention, and optimized MVCC settings for high transaction throughput. OLAP systems can use longer-running transactions and may benefit from different isolation levels optimized for consistent analytical snapshots.",
    "performance_impact": "OLTP concurrency optimization focuses on minimizing lock contention and transaction conflicts. OLAP systems can tolerate longer-running queries but need to manage resource consumption and prevent analytical queries from impacting operational performance.",
    "business_use_cases": "OLTP concurrency supports multiple users performing simultaneous business operations. OLAP concurrency enables multiple analysts and reporting systems to access data simultaneously without interfering with operational systems.",
    "example_queries": [
      {
        "description": "OLTP concurrency configuration",
        "query": "-- OLTP: Configuration for high concurrency\nSET max_connections = 200;\nSET shared_buffers = '256MB';\nSET effective_cache_size = '1GB';\nSET work_mem = '4MB';\nSET maintenance_work_mem = '64MB';\n\n-- OLTP: Default isolation level for consistency\nSET default_transaction_isolation = 'read committed';\n\n-- OLTP: Optimized checkpoint settings\nSET checkpoint_completion_target = 0.9;\nSET wal_buffers = '16MB';"
      },
      {
        "description": "OLAP concurrency and resource management",
        "query": "-- OLAP: Configuration for analytical workloads\nSET work_mem = '256MB';  -- Larger work_mem for complex queries\nSET maintenance_work_mem = '1GB';\nSET effective_cache_size = '4GB';\nSET random_page_cost = 1.1;  -- Assuming SSD storage\n\n-- OLAP: Enable parallel query execution\nSET max_parallel_workers_per_gather = 4;\nSET max_parallel_workers = 8;\nSET parallel_tuple_cost = 0.1;\nSET parallel_setup_cost = 1000;\n\n-- OLAP: Longer statement timeout for complex queries\nSET statement_timeout = '30min';"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/runtime-config-resource.html"
  },
  {
    "title": "Data Warehousing and ETL Considerations",
    "definition": "OLAP systems often serve as data warehouses that consolidate data from multiple OLTP sources through Extract, Transform, Load (ETL) processes. This requires careful consideration of data integration, transformation, and loading strategies.",
    "key_concepts": "ETL processes extract data from operational OLTP systems, transform it into analytical formats suitable for OLAP queries, and load it into data warehouse structures. This involves data cleansing, aggregation, dimensional modeling, and scheduling considerations.",
    "performance_impact": "ETL operations can be resource-intensive and must be carefully scheduled to minimize impact on operational systems. Bulk loading techniques, parallel processing, and incremental updates are essential for maintaining performance.",
    "business_use_cases": "Data warehousing enables centralized business intelligence, cross-functional reporting, historical trend analysis, and strategic decision support by consolidating data from multiple operational systems into a unified analytical platform.",
    "example_queries": [
      {
        "description": "ETL process - extracting data from OLTP to OLAP",
        "query": "-- ETL: Extract recent orders from OLTP system\nWITH recent_orders AS (\n    SELECT \n        o.order_id,\n        o.customer_id,\n        o.order_date,\n        o.total_amount,\n        c.customer_segment,\n        c.region,\n        oi.product_id,\n        oi.quantity,\n        oi.unit_price,\n        p.category,\n        p.subcategory\n    FROM orders o\n    JOIN customers c ON o.customer_id = c.customer_id\n    JOIN order_items oi ON o.order_id = oi.order_id\n    JOIN products p ON oi.product_id = p.product_id\n    WHERE o.order_date >= CURRENT_DATE - INTERVAL '1 day'\n)\n-- Transform and load into fact table\nINSERT INTO fact_sales (\n    customer_key, product_key, date_key, \n    quantity, unit_price, total_amount\n)\nSELECT \n    dc.customer_key,\n    dp.product_key,\n    TO_CHAR(ro.order_date, 'YYYYMMDD')::INTEGER,\n    ro.quantity,\n    ro.unit_price,\n    ro.quantity * ro.unit_price\nFROM recent_orders ro\nJOIN dim_customer dc ON ro.customer_id = dc.customer_id\nJOIN dim_product dp ON ro.product_id = dp.product_id;"
      },
      {
        "description": "Data warehouse maintenance - updating dimension tables",
        "query": "-- ETL: Slowly Changing Dimension (SCD) Type 2 implementation\nWITH customer_changes AS (\n    SELECT \n        c.customer_id,\n        c.customer_name,\n        c.customer_segment,\n        c.region,\n        CURRENT_TIMESTAMP as effective_date\n    FROM customers c\n    LEFT JOIN dim_customer dc ON c.customer_id = dc.customer_id \n        AND dc.is_current = true\n    WHERE dc.customer_id IS NULL \n       OR c.customer_name != dc.customer_name\n       OR c.customer_segment != dc.customer_segment\n       OR c.region != dc.region\n)\n-- Mark existing records as historical\nUPDATE dim_customer \nSET is_current = false, end_date = CURRENT_TIMESTAMP\nWHERE customer_id IN (SELECT customer_id FROM customer_changes)\n  AND is_current = true;\n\n-- Insert new current records\nINSERT INTO dim_customer (\n    customer_id, customer_name, customer_segment, region,\n    effective_date, end_date, is_current\n)\nSELECT \n    customer_id, customer_name, customer_segment, region,\n    effective_date, '9999-12-31'::DATE, true\nFROM customer_changes;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/populate.html"
  },
  {
    "title": "PostgreSQL Configuration for OLTP vs OLAP",
    "definition": "PostgreSQL can be optimized for either OLTP or OLAP workloads through different configuration parameters. The optimal settings vary significantly based on the primary use case and workload characteristics.",
    "key_concepts": "OLTP configurations prioritize transaction throughput, connection handling, and write performance. OLAP configurations emphasize query performance, memory allocation for complex operations, and parallel processing capabilities.",
    "performance_impact": "Proper configuration can dramatically improve performance for the target workload. OLTP optimizations may hurt OLAP performance and vice versa, making it important to understand the primary use case.",
    "business_use_cases": "OLTP configurations support high-volume transactional applications like e-commerce, banking, and operational systems. OLAP configurations enable efficient business intelligence, reporting, and analytical applications.",
    "example_queries": [
      {
        "description": "PostgreSQL configuration optimized for OLTP workloads",
        "query": "-- OLTP Configuration Parameters\n-- Memory settings for high concurrency\nshared_buffers = '256MB'          -- 25% of RAM for smaller systems\nwork_mem = '4MB'                  -- Small work_mem for many connections\nmaintenance_work_mem = '64MB'     -- Moderate maintenance memory\neffective_cache_size = '1GB'      -- OS cache estimate\n\n-- Connection and concurrency\nmax_connections = 200             -- Support many concurrent users\nmax_prepared_transactions = 100   -- For prepared statements\n\n-- WAL and checkpoint settings for write performance\nwal_buffers = '16MB'              -- WAL buffer size\ncheckpoint_completion_target = 0.9 -- Spread checkpoint I/O\ncheckpoint_timeout = '5min'       -- Frequent checkpoints\n\n-- Query optimization for OLTP\nrandom_page_cost = 4.0            -- Traditional disk assumption\neffective_io_concurrency = 1      -- Single disk\ndefault_statistics_target = 100   -- Standard statistics\n\n-- Logging for transaction monitoring\nlog_min_duration_statement = 1000 -- Log slow queries\nlog_checkpoints = on              -- Monitor checkpoint performance"
      },
      {
        "description": "PostgreSQL configuration optimized for OLAP workloads",
        "query": "-- OLAP Configuration Parameters\n-- Memory settings for complex queries\nshared_buffers = '1GB'            -- Larger buffer pool\nwork_mem = '256MB'                -- Large work_mem for sorting/hashing\nmaintenance_work_mem = '1GB'      -- Large maintenance operations\neffective_cache_size = '4GB'      -- Assume large OS cache\n\n-- Parallel processing\nmax_parallel_workers_per_gather = 4 -- Enable parallelism\nmax_parallel_workers = 8          -- Total parallel workers\nmax_parallel_maintenance_workers = 4 -- Parallel maintenance\nparallel_tuple_cost = 0.1         -- Encourage parallelism\nparallel_setup_cost = 1000        -- Parallel setup cost\n\n-- Query optimization for analytics\nrandom_page_cost = 1.1            -- SSD-optimized\nseq_page_cost = 1.0               -- Sequential scan cost\neffective_io_concurrency = 200    -- High I/O concurrency\ndefault_statistics_target = 500   -- Detailed statistics\n\n-- Resource limits for long queries\nstatement_timeout = '30min'       -- Allow long-running queries\nlock_timeout = '10min'            -- Longer lock waits\nidle_in_transaction_session_timeout = '60min'\n\n-- Logging for query analysis\nlog_min_duration_statement = 5000 -- Log very slow queries\nlog_statement = 'mod'             -- Log modifications\nlog_temp_files = 100MB            -- Log large temp files"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/runtime-config.html"
  },
  {
    "title": "Hybrid OLTP/OLAP Systems (HTAP)",
    "definition": "Hybrid Transaction/Analytical Processing (HTAP) systems attempt to support both OLTP and OLAP workloads on the same database platform, providing real-time analytics on operational data without the traditional ETL delays.",
    "key_concepts": "HTAP systems use techniques like columnar storage, in-memory processing, workload isolation, and intelligent query routing to serve both transactional and analytical workloads efficiently. PostgreSQL can support HTAP scenarios with proper design and configuration.",
    "performance_impact": "HTAP systems face the challenge of optimizing for conflicting requirements. Success depends on workload separation, resource management, and careful tuning to prevent analytical queries from impacting transactional performance.",
    "business_use_cases": "Real-time fraud detection, dynamic pricing, personalized recommendations, operational dashboards, real-time inventory optimization, and any scenario requiring immediate analytical insights on current operational data.",
    "example_queries": [
      {
        "description": "HTAP implementation using PostgreSQL features",
        "query": "-- HTAP: Create materialized views for real-time analytics\nCREATE MATERIALIZED VIEW mv_sales_summary AS\nSELECT \n    DATE_TRUNC('hour', order_date) as hour,\n    customer_segment,\n    product_category,\n    COUNT(*) as order_count,\n    SUM(total_amount) as total_revenue,\n    AVG(total_amount) as avg_order_value\nFROM orders o\nJOIN customers c ON o.customer_id = c.customer_id\nJOIN order_items oi ON o.order_id = oi.order_id\nJOIN products p ON oi.product_id = p.product_id\nWHERE order_date >= CURRENT_DATE - INTERVAL '7 days'\nGROUP BY DATE_TRUNC('hour', order_date), customer_segment, product_category;\n\n-- Create index for fast analytical queries\nCREATE INDEX idx_mv_sales_summary_hour_segment \nON mv_sales_summary(hour, customer_segment);\n\n-- Refresh materialized view periodically\nREFRESH MATERIALIZED VIEW CONCURRENTLY mv_sales_summary;"
      },
      {
        "description": "HTAP workload separation using connection pooling",
        "query": "-- HTAP: Separate connection pools for different workloads\n-- OLTP connections (application servers)\n-- Connection string: host=db-server port=5432 dbname=mydb user=oltp_user pool_size=50\n\n-- OLAP connections (reporting/analytics)\n-- Connection string: host=db-server port=5432 dbname=mydb user=olap_user pool_size=10\n\n-- Create roles with appropriate permissions\nCREATE ROLE oltp_user LOGIN PASSWORD 'secure_password';\nGRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO oltp_user;\n\nCREATE ROLE olap_user LOGIN PASSWORD 'secure_password';\nGRANT SELECT ON ALL TABLES IN SCHEMA public TO olap_user;\nGRANT SELECT ON ALL MATERIALIZED VIEWS IN SCHEMA public TO olap_user;\n\n-- Resource limits for analytical queries\nALTER ROLE olap_user SET statement_timeout = '30min';\nALTER ROLE oltp_user SET statement_timeout = '30s';"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/sql-creatematerializedview.html"
  }
];