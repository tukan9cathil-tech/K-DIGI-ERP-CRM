-- Jalankan script ini di SQL Editor Supabase
CREATE TABLE users_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role TEXT CHECK (role IN ('admin', 'office', 'marketing', 'manager')) DEFAULT 'marketing',
  division TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE house_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  lb INT,
  lt INT,
  bedrooms INT,
  bathrooms INT,
  carport INT,
  price_kpr BIGINT,
  price_cash_tempo BIGINT,
  price_inhouse BIGINT,
  promo TEXT,
  discount BIGINT DEFAULT 0,
  specs TEXT
);

CREATE TABLE housing_units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  block TEXT UNIQUE NOT NULL,
  catalog_id UUID REFERENCES house_catalog(id),
  sales_status TEXT DEFAULT 'Tersedia',
  build_status TEXT DEFAULT 'Belum Dibangun',
  contractor TEXT,
  progress INT DEFAULT 0
);

CREATE TABLE crm_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_nik TEXT,
  unit_id UUID REFERENCES housing_units(id),
  payment_method TEXT,
  utj_amount BIGINT DEFAULT 0,
  dp_amount BIGINT DEFAULT 0,
  status TEXT DEFAULT 'ditinjau',
  marketing_id UUID REFERENCES users_profile(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE developer_banks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bank_name TEXT NOT NULL,
  account_number TEXT NOT NULL,
  account_holder TEXT NOT NULL,
  purpose TEXT
);