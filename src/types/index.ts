export type Level = 'Cơ bản' | 'Trung bình' | 'Nâng cao';

export type DatabaseId = 'QL_SinhVien' | 'QL_BanHang' | 'QL_NhanSu' | 'QL_ThuVien';

export interface LessonSource {
  pdf: string;
  chapter: string;
  slides: string;
}

export interface TheorySubsection {
  title: string;
  body: string;
  code?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
  alert?: {
    type: 'note' | 'tip' | 'warning' | 'important';
    content: string;
  };
}

export interface TheorySection {
  sectionTitle: string;
  content: string;
  subsections?: TheorySubsection[];
}

export interface DefinitionItem {
  term: string;
  definition: string;
  note?: string;
}

export interface FormulaRuleItem {
  name: string;
  formula: string;
  explanation: string;
  example?: string;
}

export interface ExampleItem {
  title: string;
  problem: string;
  solution: string;
  explanation: string;
}

export interface RealWorldAppItem {
  scenario: string;
  details: string;
}

export interface CommonMistakeItem {
  mistake: string;
  consequence: string;
  howToFix: string;
}

export interface SelfCheckQuestion {
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  order: number;
  source: LessonSource;
  objectives: string[];
  prerequisites: string[];
  theorySections: TheorySection[];
  definitions: DefinitionItem[];
  formulasAndRules: FormulaRuleItem[];
  examples: ExampleItem[];
  realWorldApplications: RealWorldAppItem[];
  commonMistakes: CommonMistakeItem[];
  summary: string[];
  selfCheckQuestions: SelfCheckQuestion[];
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  shortTitle: string;
  pdfFilename: string;
  totalPages: number;
  description: string;
  badge: string;
  lessons: Lesson[];
  comprehensiveProject?: ComprehensiveProject;
  quiz?: Quiz;
}

export interface ColumnSchema {
  name: string;
  type: string;
  pk?: boolean;
  fk?: { table: string; column: string };
  nullable?: boolean;
  defaultValue?: string;
  description?: string;
}

export interface TableSchema {
  name: string;
  description: string;
  columns: ColumnSchema[];
  sampleRows?: any[][];
}

export interface SampleDatabase {
  id: DatabaseId;
  legacyId: 'qlsv' | 'qlbh' | 'qlda' | 'qltv';
  name: string;
  displayName: string;
  description: string;
  initSql: string;
  tables: TableSchema[];
}

export type ExerciseGradingMode = 'result' | 'dml_state' | 'ddl_table' | 'procedural';

export type ExerciseTier =
  | 'tier1_foundation'
  | 'tier2_guided'
  | 'tier3_blind'
  | 'tier4_procedural';

export type ExerciseKind = 'query' | 'dml' | 'ddl' | 'procedure' | 'function' | 'trigger';

export type ExerciseCategory =
  | 'SELECT & Lọc cơ bản'
  | 'JOIN & Đại số quan hệ'
  | 'GROUP BY, HAVING & Hàm T-SQL'
  | 'Subquery, CTE & Window'
  | 'DDL, DML, Chuẩn hóa & Giao dịch'
  | 'Đề nghiệp vụ (Blind-Schema)'
  | 'Thủ tục, Hàm & Trigger (T-SQL)'
  | 'Sửa lỗi viết tay (Phòng thi)';

export interface Exercise {
  id: string;
  chapterId: string;
  chapterLabel: string;
  category: ExerciseCategory;
  title: string;
  level: Level;
  topic: string;
  database: DatabaseId;
  gradingMode?: ExerciseGradingMode;
  tier?: ExerciseTier;
  exerciseKind?: ExerciseKind;
  description: string;
  businessPrompt?: string;
  starterSql?: string;
  relatedTables: string[];
  requirements: string[];
  syntaxSummary: string[];
  validationQuery: string;
  testCalls?: string[];
  checkOrder?: boolean;
  requireExactColumnNames?: boolean;
  hints: string[];
  solution: string;
  explanation: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  instruction: string;
  validationQuery?: string;
  solution: string;
  explanation: string;
}

export interface ComprehensiveProject {
  id: string;
  chapterId: string;
  title: string;
  scenario: string;
  database: 'qlsv' | 'qlda' | 'qlbh' | 'qltv';
  tasks: ProjectTask[];
}

export type QuizQuestionType =
  | 'single_choice'
  | 'multiple_choice'
  | 'true_false'
  | 'fill_blank'
  | 'predict_output'
  | 'find_bug';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  question: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface Quiz {
  id: string;
  chapterId?: string;
  title: string;
  description: string;
  timeMinutes: number;
  questions: QuizQuestion[];
}

export interface ComparisonTable {
  title: string;
  description: string;
  columns: string[];
  rows: string[][];
}

export interface ExamTip {
  title: string;
  rule: string;
  trap: string;
  howToAvoid: string;
}

export interface MindmapNode {
  id: string;
  label: string;
  chapterId?: string;
  category: 'core' | 'modeling' | 'theory' | 'sql' | 'admin' | 'programming' | 'advanced';
  description: string;
  connections: string[];
}

// Workbench Execution & Messaging Types
export interface QueryResult {
  statementIndex?: number;
  title?: string;
  columns: string[];
  values: any[][];
}

export interface ConsoleMessage {
  type: 'info' | 'error' | 'warning' | 'success';
  text: string;
}

export interface ExecutionResult {
  success: boolean;
  results: QueryResult[];
  messages: ConsoleMessage[];
  totalRowsAffected: number;
  executionTimeMs: number;
  formattedElapsed: string;
  hasMutatedSchemaOrData: boolean;
  switchedDatabase?: DatabaseId;
}

export interface ValidationResult {
  isCorrect: boolean;
  message: string;
  diagnosticDetails?: string;
  userResult?: QueryResult;
  expectedResult?: QueryResult;
}

export interface LiveColumnInfo {
  name: string;
  type: string;
  pk: boolean;
  fk?: { table: string; column: string };
  nullable: boolean;
}

export interface LiveTableInfo {
  name: string;
  objectType: 'table' | 'view';
  columns: LiveColumnInfo[];
}

// Cloud & Local Persistence Types
export type ExerciseProgressStatus = 'passed' | 'attempted';

export interface ExerciseProgressItem {
  exerciseId: string;
  status: ExerciseProgressStatus;
  lastSql: string;
  updatedAt: number;
}

export interface SavedQueryItem {
  id: string;
  title: string;
  dbName: DatabaseId;
  sqlContent: string;
  updatedAt: number;
}

export type SyncStateStatus = 'local' | 'saving' | 'synced' | 'error';

export interface CloudSyncStatus {
  state: SyncStateStatus;
  label: string;
  lastSyncedAt?: string;
  errorDetail?: string;
}
