import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bnvnjuqsekqwqmoiqvcl.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJudm5qdXFzZWtxd3Ftb2lxdmNsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1NzgyNzMsImV4cCI6MjExMDE1NDI3M30.2oPn0x5HMVkj8_5TYpHEDAL11RCBEoCeKth2Z--kJ4s';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface ProgressRecord {
  lesson_id: string;
  completed: boolean;
  last_accessed_at?: string;
}

export interface SubmissionRecord {
  exercise_id: string;
  sql_query: string;
  is_passed: boolean;
  execution_time_ms?: number;
  error_message?: string;
  submitted_at?: string;
}

export interface QuizResultRecord {
  quiz_id: string;
  score: number;
  total_questions: number;
  answers_json?: any;
  completed_at?: string;
}

export interface SavedQueryRecord {
  id?: number;
  title: string;
  database_name: string;
  sql_code: string;
  created_at?: string;
  updated_at?: string;
}

// Helper to get or create persistent user UUID
export function getOrCreateUserId(): string {
  if (typeof window === 'undefined') return 'server_user';
  let uid = localStorage.getItem('practice_sql_user_id');
  if (!uid) {
    uid = 'user_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
    localStorage.setItem('practice_sql_user_id', uid);
  }
  return uid;
}

// Sync progress with Supabase + LocalStorage fallback
export async function syncLessonProgress(lessonId: string, completed: boolean): Promise<boolean> {
  const userId = getOrCreateUserId();
  
  // LocalStorage update
  if (typeof window !== 'undefined') {
    const local = JSON.parse(localStorage.getItem('practice_sql_completed_lessons') || '[]');
    if (completed && !local.includes(lessonId)) {
      local.push(lessonId);
    } else if (!completed) {
      const idx = local.indexOf(lessonId);
      if (idx > -1) local.splice(idx, 1);
    }
    localStorage.setItem('practice_sql_completed_lessons', JSON.stringify(local));
  }

  // Supabase update
  try {
    const { error } = await supabase
      .from('practice_sql_progress')
      .upsert(
        { user_id: userId, lesson_id: lessonId, completed, last_accessed_at: new Date().toISOString() },
        { onConflict: 'user_id,lesson_id' }
      );
    if (error) {
      console.warn('Supabase sync warning (progress):', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase sync error (progress):', err);
    return false;
  }
}

// Record exercise submission
export async function recordExerciseSubmission(
  exerciseId: string,
  sqlQuery: string,
  isPassed: boolean,
  executionTimeMs?: number,
  errorMessage?: string
): Promise<void> {
  const userId = getOrCreateUserId();

  // Local record
  if (typeof window !== 'undefined') {
    const solved = JSON.parse(localStorage.getItem('practice_sql_solved_exercises') || '[]');
    if (isPassed && !solved.includes(exerciseId)) {
      solved.push(exerciseId);
      localStorage.setItem('practice_sql_solved_exercises', JSON.stringify(solved));
    }
    const history = JSON.parse(localStorage.getItem('practice_sql_submission_history') || '[]');
    history.unshift({ exerciseId, sqlQuery, isPassed, timestamp: new Date().toISOString() });
    localStorage.setItem('practice_sql_submission_history', JSON.stringify(history.slice(0, 50)));
  }

  // Supabase
  try {
    await supabase.from('practice_sql_submissions').insert({
      user_id: userId,
      exercise_id: exerciseId,
      sql_query: sqlQuery,
      is_passed: isPassed,
      execution_time_ms: executionTimeMs,
      error_message: errorMessage,
      submitted_at: new Date().toISOString(),
    });
  } catch (err) {
    console.warn('Supabase submission save error:', err);
  }
}

// Record Quiz Result
export async function recordQuizResult(
  quizId: string,
  score: number,
  totalQuestions: number,
  answersJson?: any
): Promise<void> {
  const userId = getOrCreateUserId();

  if (typeof window !== 'undefined') {
    const local = JSON.parse(localStorage.getItem('practice_sql_quiz_scores') || '{}');
    local[quizId] = { score, totalQuestions, timestamp: new Date().toISOString() };
    localStorage.setItem('practice_sql_quiz_scores', JSON.stringify(local));
  }

  try {
    await supabase.from('practice_sql_quiz_results').insert({
      user_id: userId,
      quiz_id: quizId,
      score,
      total_questions: totalQuestions,
      answers_json: answersJson,
      completed_at: new Date().toISOString(),
    });
  } catch (err) {
    console.warn('Supabase quiz save error:', err);
  }
}

// Save query to cloud
export async function saveQueryToCloud(
  title: string,
  databaseName: string,
  sqlCode: string
): Promise<boolean> {
  const userId = getOrCreateUserId();
  try {
    const { error } = await supabase.from('practice_sql_saved_queries').insert({
      user_id: userId,
      title,
      database_name: databaseName,
      sql_code: sqlCode,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    return !error;
  } catch {
    return false;
  }
}

// Fetch saved queries
export async function fetchUserSavedQueries(): Promise<SavedQueryRecord[]> {
  const userId = getOrCreateUserId();
  try {
    const { data } = await supabase
      .from('practice_sql_saved_queries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    return data || [];
  } catch {
    return [];
  }
}
