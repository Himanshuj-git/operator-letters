-- Operator Canon seed database schema
-- Rights-safe primary-source reading app

CREATE TABLE companies (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  website_url TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leaders (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  company_id UUID REFERENCES companies(id),
  bio_short TEXT,
  portrait_asset_id UUID,
  canonical_url TEXT,
  rights_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sources (
  id UUID PRIMARY KEY,
  leader_id UUID REFERENCES leaders(id),
  company_id UUID REFERENCES companies(id),
  title TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_domain TEXT,
  source_type TEXT CHECK (source_type IN ('official_archive','official_blog','sec_filing','pdf','book_page','third_party_archive','image_source','other')),
  rights_status TEXT CHECK (rights_status IN ('rights_cleared','source_link_only','internal_processing_only','permission_pending','public_domain_or_sec','unknown')),
  date_checked DATE,
  robots_notes TEXT,
  copyright_notice TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE works (
  id UUID PRIMARY KEY,
  leader_id UUID REFERENCES leaders(id),
  company_id UUID REFERENCES companies(id),
  source_id UUID REFERENCES sources(id),
  title TEXT NOT NULL,
  subtitle TEXT,
  work_type TEXT CHECK (work_type IN ('shareholder_letter','memo','essay','deck','speech','book_chapter','annual_report','filing','blog_post','other')),
  published_date DATE,
  published_year INT,
  reading_time_minutes INT,
  canonical_rank INT,
  availability TEXT,
  source_url TEXT,
  summary_short TEXT,
  why_it_matters TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents (
  id UUID PRIMARY KEY,
  work_id UUID REFERENCES works(id),
  display_mode TEXT CHECK (display_mode IN ('full_text','source_preview','external_only')),
  full_text TEXT,
  skim_summary TEXT,
  section_outline JSONB,
  extraction_status TEXT,
  content_hash TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE themes (
  id UUID PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT
);

CREATE TABLE work_themes (
  work_id UUID REFERENCES works(id),
  theme_id UUID REFERENCES themes(id),
  PRIMARY KEY (work_id, theme_id)
);

CREATE TABLE collections (
  id UUID PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  audience TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE collection_items (
  collection_id UUID REFERENCES collections(id),
  work_id UUID REFERENCES works(id),
  sort_order INT,
  editorial_note TEXT,
  PRIMARY KEY (collection_id, work_id)
);

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE,
  name TEXT,
  plan TEXT DEFAULT 'free',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE highlights (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  work_id UUID REFERENCES works(id),
  passage TEXT NOT NULL,
  passage_start INT,
  passage_end INT,
  note TEXT,
  visibility TEXT CHECK (visibility IN ('private','public','team')) DEFAULT 'private',
  tag TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE editorial_highlights (
  id UUID PRIMARY KEY,
  work_id UUID REFERENCES works(id),
  passage TEXT NOT NULL,
  context TEXT,
  theme_id UUID REFERENCES themes(id),
  sort_order INT,
  source_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE image_assets (
  id UUID PRIMARY KEY,
  leader_id UUID REFERENCES leaders(id),
  source_page_url TEXT,
  file_url TEXT,
  local_path TEXT,
  license TEXT,
  creator TEXT,
  attribution_text TEXT,
  dimensions TEXT,
  permission_status TEXT CHECK (permission_status IN ('cleared','needs_attribution','permission_pending','do_not_use','unknown')),
  date_checked DATE,
  crop JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE quote_cards (
  id UUID PRIMARY KEY,
  highlight_id UUID REFERENCES highlights(id),
  template_slug TEXT,
  rendered_url TEXT,
  source_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_works_leader ON works(leader_id);
CREATE INDEX idx_works_year ON works(published_year);
CREATE INDEX idx_sources_rights ON sources(rights_status);
CREATE INDEX idx_highlights_user ON highlights(user_id);
