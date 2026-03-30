-- USERS & PROFILES
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  class_standard INTEGER CHECK (class_standard BETWEEN 5 AND 12),
  board TEXT NOT NULL, -- 'CBSE','ICSE','Maharashtra','UP','Karnataka', etc.
  language_pref TEXT DEFAULT 'English',
  parent_email TEXT,
  parent_phone TEXT,
  school_name TEXT,
  city TEXT,
  state TEXT,
  subscription_tier TEXT DEFAULT 'free', -- 'free','pro','school'
  subscription_expires_at TIMESTAMPTZ,
  gyaan_points INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  last_active_date DATE,
  total_study_minutes INTEGER DEFAULT 0,
  role TEXT DEFAULT 'student', -- 'student','parent','teacher','admin'
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- SUBJECTS
CREATE TABLE subjects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_hindi TEXT,
  class_standard INTEGER,
  board TEXT,
  icon TEXT,
  color_hex TEXT,
  description TEXT,
  order_index INTEGER,
  is_active BOOLEAN DEFAULT TRUE
);

-- CHAPTERS
CREATE TABLE chapters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subject_id UUID REFERENCES subjects(id),
  title TEXT NOT NULL,
  title_hindi TEXT,
  description TEXT,
  order_index INTEGER,
  ncert_solutions JSONB, -- [{question, solution, image_url}]
  video_url TEXT,
  pdf_url TEXT,
  estimated_minutes INTEGER,
  difficulty_level INTEGER CHECK (difficulty_level BETWEEN 1 AND 5),
  key_concepts TEXT[],
  is_published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- QUESTIONS BANK
CREATE TABLE questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  chapter_id UUID REFERENCES chapters(id),
  subject_id UUID REFERENCES subjects(id),
  type TEXT NOT NULL, -- 'mcq','short_answer','long_answer','true_false','fill_blank','match'
  question_text TEXT NOT NULL,
  question_image_url TEXT,
  options JSONB, -- [{id, text, image_url}] for MCQ
  correct_answer TEXT NOT NULL,
  correct_answer_index INTEGER, -- for MCQ
  explanation TEXT NOT NULL,
  explanation_image_url TEXT,
  difficulty INTEGER CHECK (difficulty BETWEEN 1 AND 5),
  marks INTEGER DEFAULT 1,
  tags TEXT[],
  board TEXT,
  class_standard INTEGER,
  year_asked INTEGER, -- for PYQ (Previous Year Questions)
  is_ai_generated BOOLEAN DEFAULT FALSE,
  times_attempted INTEGER DEFAULT 0,
  correct_rate FLOAT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- USER PROGRESS
CREATE TABLE user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  chapter_id UUID REFERENCES chapters(id),
  subject_id UUID REFERENCES subjects(id),
  completion_percent INTEGER DEFAULT 0,
  questions_attempted INTEGER DEFAULT 0,
  questions_correct INTEGER DEFAULT 0,
  time_spent_minutes INTEGER DEFAULT 0,
  weak_topics JSONB DEFAULT '[]',
  strong_topics JSONB DEFAULT '[]',
  last_studied_at TIMESTAMPTZ,
  notes TEXT, -- student's personal notes
  bookmarked_questions UUID[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, chapter_id)
);

-- TESTS & MOCK EXAMS
CREATE TABLE tests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL, -- 'chapter','subject','full_mock','pyq','ai_generated','group_quiz'
  subject_id UUID REFERENCES subjects(id),
  chapter_ids UUID[],
  question_ids UUID[],
  total_marks INTEGER,
  duration_minutes INTEGER,
  class_standard INTEGER,
  board TEXT,
  instructions TEXT,
  created_by UUID REFERENCES profiles(id), -- NULL for platform tests
  is_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE test_attempts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  test_id UUID REFERENCES tests(id),
  answers JSONB NOT NULL, -- [{question_id, selected_answer, is_correct, time_taken_sec}]
  score INTEGER,
  total_marks INTEGER,
  percentage FLOAT,
  time_taken_minutes INTEGER,
  rank_in_platform INTEGER,
  topic_analysis JSONB, -- [{topic, accuracy_percent, questions_count}]
  ai_feedback TEXT,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  submitted_at TIMESTAMPTZ,
  status TEXT DEFAULT 'in_progress' -- 'in_progress','submitted','expired'
);

-- AI DOUBT SOLVER
CREATE TABLE doubts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  subject_id UUID REFERENCES subjects(id),
  chapter_id UUID REFERENCES chapters(id),
  question_text TEXT,
  question_image_url TEXT,
  input_method TEXT, -- 'text','voice','camera','photo_upload'
  ai_response TEXT NOT NULL,
  ai_response_language TEXT,
  follow_up_questions JSONB, -- AI suggested follow-ups
  is_resolved BOOLEAN DEFAULT FALSE,
  user_rating INTEGER CHECK (user_rating BETWEEN 1 AND 5),
  tokens_used INTEGER,
  response_time_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- HOMEWORK TRACKER
CREATE TABLE homework (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  subject_id UUID REFERENCES subjects(id),
  chapter_id UUID REFERENCES chapters(id),
  description TEXT,
  due_date DATE NOT NULL,
  assigned_by TEXT, -- teacher name
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  related_ncert_exercises JSONB,
  reminder_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- STUDY GROUPS
CREATE TABLE study_groups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  subject_id UUID REFERENCES subjects(id),
  class_standard INTEGER,
  board TEXT,
  admin_id UUID REFERENCES profiles(id),
  invite_code TEXT UNIQUE DEFAULT substring(md5(random()::text), 1, 8),
  max_members INTEGER DEFAULT 20,
  is_ai_moderated BOOLEAN DEFAULT TRUE,
  is_private BOOLEAN DEFAULT FALSE,
  member_count INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE study_group_members (
  group_id UUID REFERENCES study_groups(id),
  user_id UUID REFERENCES profiles(id),
  role TEXT DEFAULT 'member', -- 'admin','member'
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (group_id, user_id)
);

CREATE TABLE group_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID REFERENCES study_groups(id),
  sender_id UUID REFERENCES profiles(id),
  content TEXT,
  image_url TEXT,
  message_type TEXT DEFAULT 'text', -- 'text','image','quiz','ai_answer'
  is_ai_moderated BOOLEAN DEFAULT FALSE,
  is_flagged BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- GAMIFICATION
CREATE TABLE badges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  category TEXT, -- 'streak','subject','test','social','special'
  requirement_type TEXT, -- 'streak_days','points','tests_passed','doubts_solved'
  requirement_value INTEGER,
  points_reward INTEGER DEFAULT 0
);

CREATE TABLE user_badges (
  user_id UUID REFERENCES profiles(id),
  badge_id UUID REFERENCES badges(id),
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, badge_id)
);

CREATE TABLE leaderboard (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  week_start DATE,
  class_standard INTEGER,
  board TEXT,
  state TEXT,
  points_earned INTEGER DEFAULT 0,
  rank INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- NOTIFICATIONS
CREATE TABLE notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  type TEXT NOT NULL, -- 'reminder','achievement','streak','homework','result','group'
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  data JSONB,
  is_read BOOLEAN DEFAULT FALSE,
  fcm_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- PARENT LINKING
CREATE TABLE parent_child_links (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  parent_id UUID REFERENCES profiles(id),
  child_id UUID REFERENCES profiles(id),
  is_verified BOOLEAN DEFAULT FALSE,
  linked_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE doubts ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE homework ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "own_profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "own_progress" ON user_progress FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_doubts" ON doubts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_attempts" ON test_attempts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_notifications" ON notifications FOR ALL USING (auth.uid() = user_id);

-- TRIGGER FOR NEW USER
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, class_standard, board, language_pref)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Student'),
    (NEW.raw_user_meta_data->>'class_standard')::INTEGER,
    COALESCE(NEW.raw_user_meta_data->>'board', 'CBSE'),
    COALESCE(NEW.raw_user_meta_data->>'language_pref', 'English')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- FUNCTION TO INCREMENT POINTS
CREATE OR REPLACE FUNCTION increment_gyaan_points(user_id UUID, points INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE public.profiles
  SET gyaan_points = gyaan_points + points
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
