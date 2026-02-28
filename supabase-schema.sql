-- =============================================
-- JeevanRakshak Pro - Supabase Database Schema
-- =============================================

-- 1. User Profiles (extends Supabase Auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin', 'responder', 'medical_professional')),
  phone TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  blood_group TEXT,
  medical_conditions TEXT[],
  allergies TEXT[],
  avatar_url TEXT,
  locale TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Emergency Categories
CREATE TABLE emergency_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  group_name TEXT NOT NULL,
  icon TEXT,
  severity TEXT CHECK (severity IN ('critical', 'high', 'medium', 'low')) NOT NULL,
  description TEXT,
  overview TEXT,
  steps JSONB NOT NULL DEFAULT '[]',
  what_not_to_do JSONB DEFAULT '[]',
  escalation_triggers JSONB DEFAULT '[]',
  signs_and_symptoms JSONB DEFAULT '[]',
  audio_guide_url TEXT,
  illustration_url TEXT,
  tags TEXT[] DEFAULT '{}',
  version INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Triage Decision Rules
CREATE TABLE triage_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES emergency_categories(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  question TEXT NOT NULL,
  options JSONB NOT NULL DEFAULT '[]',
  parent_rule_id UUID REFERENCES triage_rules(id) ON DELETE SET NULL,
  severity_outcome TEXT CHECK (severity_outcome IN ('critical', 'high', 'medium', 'low', NULL)),
  recommendation TEXT,
  order_index INTEGER DEFAULT 0,
  version INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Incident Reports
CREATE TABLE incidents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE SET NULL,
  category_id UUID REFERENCES emergency_categories(id) ON DELETE SET NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  address TEXT,
  description TEXT,
  severity TEXT CHECK (severity IN ('critical', 'high', 'medium', 'low')),
  status TEXT DEFAULT 'reported' CHECK (status IN ('reported', 'in_progress', 'resolved', 'false_alarm')),
  triage_result JSONB,
  actions_taken TEXT[],
  outcome TEXT,
  local_id TEXT, -- for offline sync matching
  synced BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Data Version Tracking (for offline sync)
CREATE TABLE data_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name TEXT NOT NULL UNIQUE,
  current_version INTEGER DEFAULT 1,
  last_updated TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Audit Log
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE SET NULL,
  action TEXT NOT NULL,
  table_name TEXT,
  record_id UUID,
  old_data JSONB,
  new_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- Row Level Security Policies
-- =============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE triage_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Emergency Categories (public read, admin write)
CREATE POLICY "Anyone can read active categories"
  ON emergency_categories FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage categories"
  ON emergency_categories FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Triage Rules (public read, admin write)
CREATE POLICY "Anyone can read triage rules"
  ON triage_rules FOR SELECT USING (true);

CREATE POLICY "Admins can manage triage rules"
  ON triage_rules FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Incidents
CREATE POLICY "Users can view own incidents"
  ON incidents FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create incidents"
  ON incidents FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own incidents"
  ON incidents FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Responders can view all incidents"
  ON incidents FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'responder'))
  );

-- Data Versions (public read)
CREATE POLICY "Anyone can read data versions"
  ON data_versions FOR SELECT USING (true);

CREATE POLICY "Admins can update data versions"
  ON data_versions FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Audit Log
CREATE POLICY "Admins can view audit log"
  ON audit_log FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- =============================================
-- Functions & Triggers
-- =============================================

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER emergency_categories_updated_at
  BEFORE UPDATE ON emergency_categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER incidents_updated_at
  BEFORE UPDATE ON incidents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================
-- Seed Data Versions
-- =============================================
INSERT INTO data_versions (table_name, current_version) VALUES
  ('emergency_categories', 1),
  ('triage_rules', 1);

-- =============================================
-- Indexes for Performance
-- =============================================
CREATE INDEX idx_emergency_categories_group ON emergency_categories(group_name);
CREATE INDEX idx_emergency_categories_severity ON emergency_categories(severity);
CREATE INDEX idx_incidents_user ON incidents(user_id);
CREATE INDEX idx_incidents_status ON incidents(status);
CREATE INDEX idx_incidents_created ON incidents(created_at DESC);
CREATE INDEX idx_triage_rules_category ON triage_rules(category_id);
CREATE INDEX idx_triage_rules_parent ON triage_rules(parent_rule_id);
