// Auto-generated from postgres-business-use-cases.json
window.postgres_business_use_cases = [
  {
    "title": "E-commerce and Retail Systems",
    "definition": "PostgreSQL serves as the backbone for e-commerce platforms, handling product catalogs, inventory management, order processing, customer data, and payment transactions with ACID compliance ensuring data integrity across complex business operations.",
    "key_concepts": "Multi-table transactions for order processing, JSONB for flexible product attributes, full-text search for product discovery, partitioning for large transaction tables, and replication for high availability during peak shopping periods.",
    "performance_impact": "Optimized for high-concurrency read/write operations with proper indexing on product searches, efficient JOIN operations for order processing, and connection pooling to handle traffic spikes during sales events.",
    "business_use_cases": "Online marketplaces like Amazon, retail chains managing inventory across multiple locations, subscription services with recurring billing, digital product stores, and B2B procurement platforms requiring complex pricing and approval workflows.",
    "example_queries": [
      {
        "description": "Product search with inventory check and pricing",
        "query": "SELECT p.product_id, p.name, p.description, p.price,\n       i.stock_quantity, c.category_name,\n       ts_rank(to_tsvector('english', p.name || ' ' || p.description), \n                plainto_tsquery('english', 'laptop gaming')) as relevance\nFROM products p\nJOIN inventory i ON p.product_id = i.product_id\nJOIN categories c ON p.category_id = c.category_id\nWHERE to_tsvector('english', p.name || ' ' || p.description) @@ \n      plainto_tsquery('english', 'laptop gaming')\n  AND i.stock_quantity > 0\n  AND p.status = 'active'\nORDER BY relevance DESC, p.price ASC\nLIMIT 20;"
      },
      {
        "description": "Complete order processing transaction",
        "query": "BEGIN;\n-- Create order\nINSERT INTO orders (customer_id, order_date, status, total_amount)\nVALUES (12345, NOW(), 'pending', 1299.99)\nRETURNING order_id;\n\n-- Add order items and update inventory\nWITH order_items AS (\n  INSERT INTO order_items (order_id, product_id, quantity, unit_price)\n  VALUES (currval('orders_order_id_seq'), 'LAPTOP001', 1, 1299.99)\n  RETURNING product_id, quantity\n)\nUPDATE inventory \nSET stock_quantity = stock_quantity - oi.quantity,\n    last_updated = NOW()\nFROM order_items oi\nWHERE inventory.product_id = oi.product_id;\n\nCOMMIT;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
  },
  {
    "title": "Financial Services and Banking",
    "definition": "PostgreSQL provides the reliability and ACID compliance required for financial applications, supporting real-time transaction processing, regulatory compliance, risk management, and complex financial calculations with strict data consistency requirements.",
    "key_concepts": "SERIALIZABLE isolation for critical transactions, precise decimal arithmetic for monetary calculations, audit trails with temporal tables, encryption for sensitive data, and high-availability configurations for 24/7 operations.",
    "performance_impact": "Optimized for transaction throughput with minimal latency, using connection pooling for high concurrent users, read replicas for reporting workloads, and careful indexing strategies for account lookups and transaction history queries.",
    "business_use_cases": "Core banking systems, payment processors like Stripe, trading platforms, insurance claim processing, loan origination systems, regulatory reporting, fraud detection systems, and cryptocurrency exchanges requiring high-security transaction processing.",
    "example_queries": [
      {
        "description": "Secure money transfer with audit trail",
        "query": "BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;\n\n-- Verify sufficient funds\nSELECT balance FROM accounts \nWHERE account_id = 'ACC001' AND balance >= 5000.00;\n\n-- Perform transfer\nUPDATE accounts SET balance = balance - 5000.00, \n                   last_updated = NOW()\nWHERE account_id = 'ACC001';\n\nUPDATE accounts SET balance = balance + 5000.00,\n                   last_updated = NOW() \nWHERE account_id = 'ACC002';\n\n-- Create audit record\nINSERT INTO transaction_log (from_account, to_account, amount, \n                           transaction_type, timestamp, reference_id)\nVALUES ('ACC001', 'ACC002', 5000.00, 'TRANSFER', NOW(), \n        gen_random_uuid());\n\nCOMMIT;"
      },
      {
        "description": "Daily balance reconciliation report",
        "query": "WITH daily_summary AS (\n  SELECT account_id,\n         SUM(CASE WHEN transaction_type = 'CREDIT' THEN amount ELSE 0 END) as credits,\n         SUM(CASE WHEN transaction_type = 'DEBIT' THEN amount ELSE 0 END) as debits,\n         COUNT(*) as transaction_count\n  FROM transaction_log \n  WHERE DATE(timestamp) = CURRENT_DATE\n  GROUP BY account_id\n)\nSELECT a.account_id, a.account_holder, a.balance,\n       COALESCE(ds.credits, 0) as daily_credits,\n       COALESCE(ds.debits, 0) as daily_debits,\n       COALESCE(ds.transaction_count, 0) as daily_transactions\nFROM accounts a\nLEFT JOIN daily_summary ds ON a.account_id = ds.account_id\nORDER BY a.account_id;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/datatype-numeric.html"
  },
  {
    "title": "Healthcare and Medical Records",
    "definition": "PostgreSQL supports healthcare systems by managing patient records, medical histories, appointment scheduling, billing, and clinical data while ensuring HIPAA compliance, data privacy, and maintaining detailed audit trails for regulatory requirements.",
    "key_concepts": "Row-level security for patient data privacy, JSONB for flexible medical record structures, temporal tables for medical history tracking, encryption at rest and in transit, and integration with HL7 standards for healthcare data exchange.",
    "performance_impact": "Optimized for complex queries across patient histories, efficient indexing on patient identifiers and medical codes, partitioning large tables by date ranges, and read replicas for reporting and analytics workloads.",
    "business_use_cases": "Electronic Health Records (EHR) systems, hospital management systems, telemedicine platforms, medical billing systems, clinical trial management, pharmaceutical research databases, and healthcare analytics platforms.",
    "example_queries": [
      {
        "description": "Patient medical history with privacy controls",
        "query": "-- Enable row-level security for patient data\nSELECT p.patient_id, p.first_name, p.last_name, p.date_of_birth,\n       mr.visit_date, mr.diagnosis_codes, mr.treatment_notes,\n       pr.medication_name, pr.dosage, pr.prescribed_date\nFROM patients p\nJOIN medical_records mr ON p.patient_id = mr.patient_id\nLEFT JOIN prescriptions pr ON mr.record_id = pr.record_id\nWHERE p.patient_id = $1\n  AND (current_setting('app.user_role') = 'doctor' \n       OR current_setting('app.user_id')::int = p.assigned_doctor_id)\nORDER BY mr.visit_date DESC\nLIMIT 50;"
      },
      {
        "description": "Appointment scheduling with conflict detection",
        "query": "BEGIN;\n\n-- Check for scheduling conflicts\nSELECT COUNT(*) FROM appointments \nWHERE doctor_id = $1 \n  AND appointment_date = $2\n  AND (appointment_time, appointment_time + INTERVAL '30 minutes') \n      OVERLAPS ($3::time, $3::time + INTERVAL '30 minutes')\n  AND status != 'cancelled';\n\n-- Create appointment if no conflicts\nINSERT INTO appointments (patient_id, doctor_id, appointment_date, \n                         appointment_time, appointment_type, status)\nSELECT $4, $1, $2, $3, $5, 'scheduled'\nWHERE NOT EXISTS (\n  SELECT 1 FROM appointments \n  WHERE doctor_id = $1 AND appointment_date = $2\n    AND (appointment_time, appointment_time + INTERVAL '30 minutes') \n        OVERLAPS ($3::time, $3::time + INTERVAL '30 minutes')\n    AND status != 'cancelled'\n);\n\nCOMMIT;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/ddl-rowsecurity.html"
  },
  {
    "title": "Content Management and Media",
    "definition": "PostgreSQL excels in content management systems by handling large volumes of text, images, and multimedia content with full-text search capabilities, version control, user-generated content, and complex content relationships for modern digital platforms.",
    "key_concepts": "Full-text search with ranking and highlighting, JSONB for flexible content metadata, large object storage for media files, content versioning with temporal tables, and multi-language support with proper collation and text processing.",
    "performance_impact": "Optimized full-text search indexes, efficient JSONB queries for content attributes, proper indexing strategies for content discovery, and caching strategies for frequently accessed content to reduce database load.",
    "business_use_cases": "News websites and publishing platforms, social media applications, corporate intranets and wikis, e-learning platforms, digital asset management systems, blog platforms, and content delivery networks requiring sophisticated search and categorization.",
    "example_queries": [
      {
        "description": "Advanced content search with ranking and filtering",
        "query": "SELECT c.content_id, c.title, c.summary, c.published_date,\n       c.author_id, u.username as author_name,\n       ts_rank_cd(to_tsvector('english', c.title || ' ' || c.content), \n                   plainto_tsquery('english', $1)) as relevance,\n       ts_headline('english', c.content, plainto_tsquery('english', $1),\n                   'MaxWords=50, MinWords=20') as snippet\nFROM content c\nJOIN users u ON c.author_id = u.user_id\nJOIN content_categories cc ON c.content_id = cc.content_id\nWHERE to_tsvector('english', c.title || ' ' || c.content) @@ \n      plainto_tsquery('english', $1)\n  AND c.status = 'published'\n  AND c.published_date >= NOW() - INTERVAL '1 year'\n  AND cc.category_id = ANY($2::int[])\nORDER BY relevance DESC, c.published_date DESC\nLIMIT 20;"
      },
      {
        "description": "Content versioning and approval workflow",
        "query": "BEGIN;\n\n-- Create new content version\nINSERT INTO content_versions (content_id, version_number, title, \n                             content, metadata, created_by, created_at)\nSELECT content_id, \n       COALESCE(MAX(version_number), 0) + 1,\n       $2, $3, $4, $5, NOW()\nFROM content_versions \nWHERE content_id = $1\nGROUP BY content_id;\n\n-- Update workflow status\nINSERT INTO content_workflow (content_id, version_number, status, \n                             assigned_to, created_at)\nVALUES ($1, \n        (SELECT MAX(version_number) FROM content_versions WHERE content_id = $1),\n        'pending_review', $6, NOW());\n\nCOMMIT;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/textsearch.html"
  },
  {
    "title": "IoT and Sensor Data Management",
    "definition": "PostgreSQL handles Internet of Things (IoT) applications by efficiently storing and analyzing massive volumes of time-series sensor data, device telemetry, and real-time monitoring information with specialized extensions like TimescaleDB for time-series optimization.",
    "key_concepts": "Time-series data partitioning, JSONB for flexible sensor payloads, continuous aggregates for real-time analytics, data retention policies for managing storage costs, and integration with message queues for high-throughput data ingestion.",
    "performance_impact": "Optimized for high-volume inserts with batch processing, time-based partitioning for efficient queries, compression for historical data, and specialized indexes for time-range queries and device-specific lookups.",
    "business_use_cases": "Smart city infrastructure monitoring, industrial equipment predictive maintenance, environmental monitoring systems, fleet management and vehicle tracking, smart home automation, agricultural monitoring, and energy management systems.",
    "example_queries": [
      {
        "description": "Real-time sensor data aggregation and alerting",
        "query": "-- Create materialized view for real-time monitoring\nCREATE MATERIALIZED VIEW sensor_alerts AS\nSELECT device_id, sensor_type, \n       AVG(value) as avg_value,\n       MAX(value) as max_value,\n       MIN(value) as min_value,\n       COUNT(*) as reading_count,\n       MAX(timestamp) as last_reading\nFROM sensor_data \nWHERE timestamp >= NOW() - INTERVAL '1 hour'\nGROUP BY device_id, sensor_type\nHAVING AVG(value) > (\n  SELECT threshold_value \n  FROM device_thresholds dt \n  WHERE dt.device_id = sensor_data.device_id \n    AND dt.sensor_type = sensor_data.sensor_type\n);\n\n-- Query for active alerts\nSELECT sa.device_id, d.device_name, d.location,\n       sa.sensor_type, sa.avg_value, sa.max_value,\n       dt.threshold_value, sa.last_reading\nFROM sensor_alerts sa\nJOIN devices d ON sa.device_id = d.device_id\nJOIN device_thresholds dt ON sa.device_id = dt.device_id \n                          AND sa.sensor_type = dt.sensor_type\nWHERE sa.avg_value > dt.threshold_value\nORDER BY sa.max_value DESC;"
      },
      {
        "description": "Historical trend analysis for predictive maintenance",
        "query": "WITH device_trends AS (\n  SELECT device_id,\n         DATE_TRUNC('day', timestamp) as day,\n         sensor_type,\n         AVG(value) as daily_avg,\n         STDDEV(value) as daily_stddev,\n         LAG(AVG(value)) OVER (\n           PARTITION BY device_id, sensor_type \n           ORDER BY DATE_TRUNC('day', timestamp)\n         ) as prev_day_avg\n  FROM sensor_data \n  WHERE timestamp >= NOW() - INTERVAL '30 days'\n    AND sensor_type IN ('temperature', 'vibration', 'pressure')\n  GROUP BY device_id, DATE_TRUNC('day', timestamp), sensor_type\n)\nSELECT dt.device_id, d.device_name, dt.sensor_type,\n       dt.day, dt.daily_avg, dt.daily_stddev,\n       CASE \n         WHEN dt.daily_avg > dt.prev_day_avg * 1.2 THEN 'INCREASING'\n         WHEN dt.daily_avg < dt.prev_day_avg * 0.8 THEN 'DECREASING'\n         ELSE 'STABLE'\n       END as trend,\n       dt.daily_avg - dt.prev_day_avg as change_amount\nFROM device_trends dt\nJOIN devices d ON dt.device_id = d.device_id\nWHERE dt.prev_day_avg IS NOT NULL\nORDER BY dt.device_id, dt.sensor_type, dt.day DESC;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/ddl-partitioning.html"
  },
  {
    "title": "Analytics and Business Intelligence",
    "definition": "PostgreSQL serves as a powerful analytical database supporting complex business intelligence workloads, data warehousing, reporting systems, and advanced analytics with window functions, CTEs, and statistical functions for comprehensive data analysis.",
    "key_concepts": "Advanced SQL analytics with window functions, materialized views for performance, columnar storage extensions, data partitioning strategies, ETL processes with foreign data wrappers, and integration with BI tools like Tableau and Power BI.",
    "performance_impact": "Optimized for complex analytical queries with proper indexing strategies, query optimization for large datasets, parallel query execution, and read replica configurations to separate analytical workloads from transactional systems.",
    "business_use_cases": "Corporate dashboards and KPI tracking, sales performance analysis, customer behavior analytics, financial reporting and compliance, supply chain optimization, marketing campaign analysis, and data science platforms requiring SQL-based analytics.",
    "example_queries": [
      {
        "description": "Sales performance analysis with window functions",
        "query": "WITH monthly_sales AS (\n  SELECT \n    DATE_TRUNC('month', order_date) as month,\n    salesperson_id,\n    SUM(total_amount) as monthly_total,\n    COUNT(*) as orders_count,\n    AVG(total_amount) as avg_order_value\n  FROM orders o\n  JOIN order_items oi ON o.order_id = oi.order_id\n  WHERE order_date >= DATE_TRUNC('year', CURRENT_DATE)\n  GROUP BY DATE_TRUNC('month', order_date), salesperson_id\n)\nSELECT \n  ms.month,\n  sp.name as salesperson_name,\n  ms.monthly_total,\n  ms.orders_count,\n  ms.avg_order_value,\n  LAG(ms.monthly_total) OVER (\n    PARTITION BY ms.salesperson_id \n    ORDER BY ms.month\n  ) as prev_month_total,\n  RANK() OVER (\n    PARTITION BY ms.month \n    ORDER BY ms.monthly_total DESC\n  ) as monthly_rank,\n  SUM(ms.monthly_total) OVER (\n    PARTITION BY ms.salesperson_id \n    ORDER BY ms.month \n    ROWS UNBOUNDED PRECEDING\n  ) as running_total\nFROM monthly_sales ms\nJOIN salespeople sp ON ms.salesperson_id = sp.salesperson_id\nORDER BY ms.month DESC, ms.monthly_total DESC;"
      },
      {
        "description": "Customer cohort analysis for retention metrics",
        "query": "WITH customer_cohorts AS (\n  SELECT \n    customer_id,\n    DATE_TRUNC('month', MIN(order_date)) as cohort_month,\n    MIN(order_date) as first_order_date\n  FROM orders\n  GROUP BY customer_id\n),\ncohort_data AS (\n  SELECT \n    cc.cohort_month,\n    DATE_TRUNC('month', o.order_date) as order_month,\n    EXTRACT(YEAR FROM AGE(o.order_date, cc.first_order_date)) * 12 + \n    EXTRACT(MONTH FROM AGE(o.order_date, cc.first_order_date)) as period_number,\n    COUNT(DISTINCT o.customer_id) as customers\n  FROM customer_cohorts cc\n  JOIN orders o ON cc.customer_id = o.customer_id\n  GROUP BY cc.cohort_month, DATE_TRUNC('month', o.order_date)\n)\nSELECT \n  cohort_month,\n  period_number,\n  customers,\n  FIRST_VALUE(customers) OVER (\n    PARTITION BY cohort_month \n    ORDER BY period_number\n  ) as cohort_size,\n  ROUND(\n    customers::numeric / FIRST_VALUE(customers) OVER (\n      PARTITION BY cohort_month \n      ORDER BY period_number\n    ) * 100, 2\n  ) as retention_rate\nFROM cohort_data\nWHERE cohort_month >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '12 months')\nORDER BY cohort_month, period_number;"
      }
    ],
    "reference_link": "https://www.postgresql.org/docs/current/tutorial-window.html"
  },
  {
    "title": "Geographic Information Systems (GIS)",
    "definition": "PostgreSQL with PostGIS extension provides comprehensive geospatial capabilities for location-based applications, mapping services, spatial analysis, and geographic data management with support for complex geometric operations and spatial indexing.",
    "key_concepts": "Spatial data types (geometry, geography), spatial indexing with GiST, coordinate reference systems, spatial functions for distance and area calculations, and integration with mapping libraries and GIS software for comprehensive location intelligence.",
    "performance_impact": "Optimized spatial queries with proper GiST indexing, efficient nearest-neighbor searches, spatial clustering for large datasets, and query optimization for complex geometric operations and spatial joins.",
    "business_use_cases": "Ride-sharing and delivery applications, real estate platforms with location search, fleet management and logistics optimization, urban planning and smart city applications, environmental monitoring, retail location analysis, and location-based marketing platforms.",
    "example_queries": [
      {
        "description": "Find nearby restaurants with distance calculation",
        "query": "SELECT r.restaurant_id, r.name, r.cuisine_type, r.rating,\n       ST_Distance(\n         ST_GeogFromText('POINT(-73.9857 40.7484)'), -- User location (NYC)\n         r.location\n       ) as distance_meters,\n       ST_AsText(r.location) as coordinates\nFROM restaurants r\nWHERE ST_DWithin(\n  ST_GeogFromText('POINT(-73.9857 40.7484)'),\n  r.location,\n  1000  -- Within 1km\n)\n  AND r.is_active = true\n  AND r.rating >= 4.0\nORDER BY distance_meters ASC\nLIMIT 10;"
      },
      {
        "description": "Delivery route optimization with spatial analysis",
        "query": "WITH delivery_zones AS (\n  SELECT zone_id, zone_name, zone_polygon,\n         ST_Centroid(zone_polygon) as zone_center\n  FROM delivery_zones\n  WHERE is_active = true\n),\norders_in_zones AS (\n  SELECT o.order_id, o.delivery_address, o.order_time,\n         dz.zone_id, dz.zone_name,\n         ST_Distance(dz.zone_center, o.delivery_location) as distance_from_center\n  FROM orders o\n  JOIN delivery_zones dz ON ST_Within(o.delivery_location, dz.zone_polygon)\n  WHERE o.status = 'ready_for_delivery'\n    AND o.order_time >= CURRENT_DATE\n)\nSELECT zone_id, zone_name,\n       COUNT(*) as pending_deliveries,\n       AVG(distance_from_center) as avg_distance_from_center,\n       STRING_AGG(order_id::text, ', ' ORDER BY distance_from_center) as order_sequence\nFROM orders_in_zones\nGROUP BY zone_id, zone_name\nORDER BY pending_deliveries DESC, avg_distance_from_center ASC;"
      }
    ],
    "reference_link": "https://postgis.net/documentation/"
  }
];