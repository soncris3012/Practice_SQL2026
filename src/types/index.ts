export type Level = 'Cơ bản' | 'Trung bình' | 'Nâng cao';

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
  id: 'qlsv' | 'qlda' | 'qlbh' | 'qltv';
  name: string;
  tagline: string;
  description: string;
  initSql: string;
  tables: TableSchema[];
}

export interface Exercise {
  id: string;
  chapterId: string;
  title: string;
  level: Level;
  topic: string;
  database: 'qlsv' | 'qlda' | 'qlbh' | 'qltv';
  description: string;
  requirements: string[];
  sampleExpectedOutput?: {
    columns: string[];
    rows: any[][];
  };
  validationQuery: string;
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
