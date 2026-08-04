INSERT INTO categories (id, label, sort_order) VALUES
  ('phones', 'Phones', 10),
  ('laptops', 'Laptops', 20),
  ('gaming', 'Gaming PCs', 30),
  ('tablets', 'Tablets', 40),
  ('cameras', 'Cameras', 50),
  ('smart-watches', 'Smart Watches', 60),
  ('accessories', 'Accessories', 70),
  ('printers', 'Printers', 80),
  ('monitors', 'Monitors', 90),
  ('networking', 'Networking', 100),
  ('audio', 'Audio', 110)
ON CONFLICT (id) DO NOTHING;

INSERT INTO conditions (id, label, badge_color, warranty_period, return_policy, inspection_notes, quality_score, customer_message) VALUES
  ('brand-new', 'Brand New', '#146b4f', '12 months', '7-day sealed-box return window', 'Factory sealed and supplier documented.', 100, 'Factory sealed with official warranty documents.'),
  ('uk-used-a', 'UK Used Grade A', '#2563a9', '6 months', '3-day functional return window', 'Excellent cosmetic condition with function checks.', 88, 'Excellent cosmetic condition with disclosed battery or wear notes.'),
  ('certified-refurbished', 'Certified Refurbished', '#16806a', '6 months', '7-day functional return window', 'Technician inspected, cleaned, and restored.', 84, 'Inspected, cleaned, tested, and restored by approved technicians.'),
  ('ex-display', 'Ex Display', '#7c3aed', '3 months', '3-day functional return window', 'Open-box display unit with visible condition notes.', 78, 'Open-box retail display unit with visible condition notes.'),
  ('loan-recovery', 'Loan Recovery Item', '#a16207', '90 days', 'Functional exchange only', 'Recovered inventory checked for ownership, function, and serial validity.', 74, 'Recovered inventory inspected for ownership, function, and serial validity.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO branches (id, name, city, coverage) VALUES
  ('lusaka', 'Lusaka Flagship', 'Lusaka', 'Pickup, same-day city delivery, warranty intake'),
  ('kitwe', 'Kitwe Partner Desk', 'Kitwe', 'Copperbelt pickup, reserved stock, customer support'),
  ('ndola', 'Ndola Fulfilment Point', 'Ndola', 'North-bound courier handoff and local pickup'),
  ('warehouse', 'Central Warehouse', 'Lusaka', 'Transfers, supplier deliveries, quality control')
ON CONFLICT (id) DO NOTHING;
