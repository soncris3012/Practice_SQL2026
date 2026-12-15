'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { User } from 'firebase/auth';
import {
  CloudSyncStatus,
  ConsoleMessage,
  DatabaseId,
  Exercise,
  ExerciseProgressItem,
  LiveTableInfo,
  QueryResult,
  SavedQueryItem,
  ValidationResult,
} from '@/types';
import { courseChapters } from '@/data/courseData';
import { practiceExercises } from '@/data/exercises';
import {
  computeExpectedPreview,
  evaluateExerciseSubmission,
  executeTSql,
  exportActiveDatabaseBinary,
  initDatabaseFromSeed,
  inspectLiveSchema,
  loadDatabaseFromBinary,
} from '@/engine/sqlEngine';
import {
  signInWithEmailPassword,
  signInWithGooglePopup,
  signOutFirebase,
  signUpWithEmailPassword,
  subscribeToAuthChanges,
} from '@/services/firebase';
import {
  checkIsAdmin,
  collectDeviceTelemetry,
  DeviceHardwareInfo,
  fetchNetworkAndLocation,
  getOrCreateClientSessionId,
  upsertClientSession,
} from '@/services/telemetryService';
import {
  cancelPendingSnapshotAutoSave,
  deleteUserQuery,
  listSavedQueries,
  loadAllExerciseProgress,
  loadDatabaseSnapshot,
  resetDatabaseSnapshot,
  saveDatabaseSnapshot,
  saveUserQuery,
  scheduleSnapshotAutoSave,
  syncExerciseProgress,
} from '@/services/dbSyncService';

import { TopToolbar, WorkspaceMode } from './TopToolbar';
import { LeftSidebar } from './LeftSidebar';
import { ExercisePromptBar } from './ExercisePromptBar';
import { SqlEditorHandle, SqlEditorPane } from './SqlEditorPane';
import { OutputPanel } from './OutputPanel';
import { StatusBar } from './StatusBar';
import { ReferenceDrawer } from './ReferenceDrawer';
import { LessonWorkspace } from './LessonWorkspace';
import { StudyToolsWorkspace } from './StudyToolsWorkspace';
import { AdminDashboard } from './AdminDashboard';
import { AuthGate } from './AuthGate';

const LS_COMPLETED_LESSONS_KEY = 'csdl_completed_lessons_v1';

export const SsmsWorkbench: React.FC = () => {
  // Primary workspace mode
  const [activeMode, setActiveMode] = useState<WorkspaceMode>('lessons');

  // Lesson progress state
  const [activeLessonId, setActiveLessonId] = useState<string>(
    courseChapters[0].lessons[0].id
  );
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});

  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Active DB & Schema
  const [selectedDb, setSelectedDb] = useState<DatabaseId>('QL_SinhVien');
  const [liveSchema, setLiveSchema] = useState<LiveTableInfo[]>([]);
  const [hasUnsavedSnapshot, setHasUnsavedSnapshot] = useState(false);

  // Sidebar & Split Layout state
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [sidebarTab, setSidebarTab] = useState<'explorer' | 'exercises' | 'saved'>('exercises');
  const [sidebarWidth, setSidebarWidth] = useState(280);
  const [outputHeightPct, setOutputHeightPct] = useState(40);
  const [darkMode, setDarkMode] = useState(false);

  // Exercise state
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(practiceExercises[0]);
  const [examMode, setExamMode] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, ExerciseProgressItem>>({});
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [expectedPreview, setExpectedPreview] = useState<QueryResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  // Editor & Execution state
  const [sqlCode, setSqlCode] = useState<string>(
    `-- ${practiceExercises[0].id}: ${practiceExercises[0].title}\nSELECT * FROM SinhVien;`
  );
  const [results, setResults] = useState<QueryResult[]>([]);
  const [messages, setMessages] = useState<ConsoleMessage[]>([]);
  const [outputTab, setOutputTab] = useState<'results' | 'messages'>('results');
  const [isExecuting, setIsExecuting] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [connectionState, setConnectionState] = useState<
    'connected' | 'executing' | 'success' | 'error'
  >('connected');
  const [elapsedText, setElapsedText] = useState('');
  const [rowsCount, setRowsCount] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });

  // Cloud Sync & Saved Queries
  const [savedQueries, setSavedQueries] = useState<SavedQueryItem[]>([]);
  const [isSavingDb, setIsSavingDb] = useState(false);
  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>({
    state: 'local',
    label: '',
  });

  // Reference Drawer
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Refs
  const editorRef = useRef<SqlEditorHandle | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const activeDbRef = useRef<DatabaseId>(selectedDb);
  const userRef = useRef<User | null>(user);
  const dirtyRef = useRef<boolean>(hasUnsavedSnapshot);
  const deviceInfoRef = useRef<DeviceHardwareInfo | null>(null);
  const geoInfoRef = useRef<{
    ipAddress: string;
    ward: string;
    provinceCity: string;
    locationSource: 'GPS' | 'IP' | 'Unknown';
  } | null>(null);

  useEffect(() => {
    activeDbRef.current = selectedDb;
  }, [selectedDb]);
  useEffect(() => {
    userRef.current = user;
  }, [user]);
  useEffect(() => {
    dirtyRef.current = hasUnsavedSnapshot;
  }, [hasUnsavedSnapshot]);

  // Restore theme & completed lessons
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const savedTheme = localStorage.getItem('ssms_workbench_theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }

    try {
      const rawLessons = localStorage.getItem(LS_COMPLETED_LESSONS_KEY);
      if (rawLessons) {
        setCompletedLessons(JSON.parse(rawLessons));
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  const handleToggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ssms_workbench_theme', next ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', next);
    }
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const next = { ...prev, [lessonId]: !prev[lessonId] };
      if (typeof window !== 'undefined') {
        localStorage.setItem(LS_COMPLETED_LESSONS_KEY, JSON.stringify(next));
      }
      return next;
    });
  };

  // Load DB (from Cloud Snapshot -> IndexedDB -> Seed SQL)
  const initializeDbWithSnapshot = useCallback(
    async (dbId: DatabaseId, uid?: string | null) => {
      cancelPendingSnapshotAutoSave();
      const snapshot = await loadDatabaseSnapshot(dbId, uid);
      if (snapshot) {
        await loadDatabaseFromBinary(dbId, snapshot.bytes);
      } else {
        await initDatabaseFromSeed(dbId);
      }

      setHasUnsavedSnapshot(false);
      const schema = await inspectLiveSchema(dbId);
      setLiveSchema(schema);
    },
    []
  );

  // Subscribe to Firebase Auth changes
  useEffect(() => {
    const unsub = subscribeToAuthChanges(async (fbUser) => {
      setUser(fbUser);
      const uid = fbUser?.uid || null;

      if (!fbUser) {
        setCloudStatus({ state: 'local', label: '' });
        setIsAdmin(false);
        setProgressMap({});
        setSavedQueries([]);
        setActiveMode((prev) => (prev === 'admin' ? 'lessons' : prev));
        setAuthReady(true);
        return;
      }

      setCloudStatus({ state: 'synced', label: 'Đã đồng bộ' });

      const [prog, queries, adminFlag] = await Promise.all([
        loadAllExerciseProgress(uid),
        listSavedQueries(uid),
        checkIsAdmin(uid),
      ]);
      setIsAdmin(adminFlag);
      if (!adminFlag) {
        setActiveMode((prev) => (prev === 'admin' ? 'lessons' : prev));
      }
      setProgressMap(prog);
      setSavedQueries(queries);

      await initializeDbWithSnapshot(activeDbRef.current, uid);
      setAuthReady(true);
    });

    return () => {
      unsub();
      cancelPendingSnapshotAutoSave();
    };
  }, [initializeDbWithSnapshot]);

  // Compute Expected Result preview whenever activeExercise changes
  useEffect(() => {
    let cancelled = false;
    if (!activeExercise) {
      setExpectedPreview(null);
      return;
    }
    computeExpectedPreview(activeExercise).then((res) => {
      if (!cancelled) setExpectedPreview(res);
    });
    return () => {
      cancelled = true;
    };
  }, [activeExercise]);

  // Flush unsaved snapshot before switching DB
  const flushSnapshotIfNeeded = useCallback(async () => {
    if (!dirtyRef.current) return;
    const bin = exportActiveDatabaseBinary();
    if (!bin) return;
    await saveDatabaseSnapshot(activeDbRef.current, bin, userRef.current?.uid);
    setHasUnsavedSnapshot(false);
  }, []);

  // Switch active Database
  const handleSelectDb = useCallback(
    async (nextDb: DatabaseId) => {
      if (nextDb === activeDbRef.current) return;
      await flushSnapshotIfNeeded();
      setSelectedDb(nextDb);
      setResults([]);
      setRowsCount(null);
      setElapsedText('');
      await initializeDbWithSnapshot(nextDb, userRef.current?.uid);
    },
    [flushSnapshotIfNeeded, initializeDbWithSnapshot]
  );

  // Select Exercise
  const handleSelectExercise = useCallback(
    async (ex: Exercise) => {
      setActiveExercise(ex);
      setValidationResult(null);
      if (ex.database !== activeDbRef.current) {
        await handleSelectDb(ex.database);
      }
      const savedAttempt = progressMap[ex.id]?.lastSql;
      if (savedAttempt && savedAttempt.trim()) {
        setSqlCode(savedAttempt);
      } else if (ex.starterSql) {
        setSqlCode(ex.starterSql);
      } else if (examMode) {
        setSqlCode(`-- ${ex.id}\n\n`);
      } else {
        setSqlCode(`-- ${ex.id}: ${ex.title}\n-- Bảng: ${ex.relatedTables.join(', ')}\n\n`);
      }
    },
    [examMode, handleSelectDb, progressMap]
  );

  // Manual Save DB Snapshot
  const handleSaveDb = useCallback(async () => {
    const bin = exportActiveDatabaseBinary();
    if (!bin) return;
    setIsSavingDb(true);
    setCloudStatus({ state: 'saving', label: 'Đang lưu...' });

    const res = await saveDatabaseSnapshot(selectedDb, bin, userRef.current?.uid);
    setIsSavingDb(false);
    setHasUnsavedSnapshot(false);

    if (res.ok && res.target === 'cloud') {
      setCloudStatus({ state: 'synced', label: 'Đã đồng bộ' });
    } else if (!res.ok && res.errorMessage) {
      setCloudStatus({
        state: 'error',
        label: 'Lỗi đồng bộ',
        errorDetail: res.errorMessage,
      });
      setMessages((prev) => [{ type: 'warning', text: res.errorMessage! }, ...prev]);
      setOutputTab('messages');
    } else {
      setCloudStatus({ state: 'local', label: '' });
    }
  }, [selectedDb]);

  // Execute T-SQL (F5 / Ctrl+Enter)
  const handleExecute = useCallback(async () => {
    const payload = editorRef.current?.getExecutableSql() || {
      sql: sqlCode,
      isSelection: false,
    };
    const targetSql = payload.sql;
    if (!targetSql.trim()) return;

    setIsExecuting(true);
    setConnectionState('executing');
    setHasError(false);

    const execRes = await executeTSql(targetSql, selectedDb);
    setIsExecuting(false);
    setResults(execRes.results);
    setMessages(execRes.messages);
    setElapsedText(
      execRes.executionTimeMs < 1000
        ? `${Math.round(execRes.executionTimeMs)} ms`
        : `${(execRes.executionTimeMs / 1000).toFixed(2)} s`
    );

    if (execRes.switchedDatabase && execRes.switchedDatabase !== selectedDb) {
      setSelectedDb(execRes.switchedDatabase);
    }

    const totalRows = execRes.results.reduce((acc, r) => acc + r.values.length, 0);
    setRowsCount(execRes.results.length > 0 ? totalRows : null);

    if (!execRes.success) {
      setHasError(true);
      setConnectionState('error');
      setOutputTab('messages');
    } else {
      setConnectionState('success');
      setOutputTab(execRes.results.length > 0 ? 'results' : 'messages');
    }

    if (execRes.hasMutatedSchemaOrData) {
      const targetDb = execRes.switchedDatabase || selectedDb;
      const updatedSchema = await inspectLiveSchema(targetDb);
      setLiveSchema(updatedSchema);
      setHasUnsavedSnapshot(true);

      scheduleSnapshotAutoSave(async () => {
        const bytes = exportActiveDatabaseBinary();
        if (!bytes) return;
        setCloudStatus({ state: 'saving', label: 'Đang lưu...' });
        const saveRes = await saveDatabaseSnapshot(
          activeDbRef.current,
          bytes,
          userRef.current?.uid
        );
        setHasUnsavedSnapshot(false);
        if (saveRes.ok && saveRes.target === 'cloud') {
          setCloudStatus({ state: 'synced', label: 'Đã đồng bộ' });
        } else if (!saveRes.ok && saveRes.errorMessage) {
          setCloudStatus({
            state: 'error',
            label: 'Lỗi đồng bộ',
            errorDetail: saveRes.errorMessage,
          });
        } else {
          setCloudStatus({ state: 'local', label: '' });
        }
      });
    }
  }, [selectedDb, sqlCode]);

  // Quick Preview Table: SELECT TOP 100 * FROM ...
  const handlePreviewTable = useCallback(
    async (tableName: string) => {
      const previewSql = `SELECT TOP 100 * FROM [${tableName}];`;
      setSqlCode(previewSql);
      setActiveMode('sql');
      setIsExecuting(true);
      setConnectionState('executing');
      const execRes = await executeTSql(previewSql, selectedDb);
      setIsExecuting(false);
      setResults(execRes.results);
      setMessages(execRes.messages);
      setHasError(!execRes.success);
      setConnectionState(execRes.success ? 'success' : 'error');
      setOutputTab(execRes.success ? 'results' : 'messages');
      const totalRows = execRes.results.reduce((acc, r) => acc + r.values.length, 0);
      setRowsCount(totalRows);
    },
    [selectedDb]
  );

  // Reset Active Database to clean Seed state
  const handleResetDb = useCallback(async () => {
    cancelPendingSnapshotAutoSave();
    await resetDatabaseSnapshot(selectedDb, userRef.current?.uid);
    await initDatabaseFromSeed(selectedDb);
    const updatedSchema = await inspectLiveSchema(selectedDb);
    setLiveSchema(updatedSchema);
    setHasUnsavedSnapshot(false);
    setResults([]);
    setRowsCount(null);
    setValidationResult(null);
    setMessages([{ type: 'success', text: `Đã khôi phục dữ liệu mẫu gốc cho '${selectedDb}'.` }]);
    setOutputTab('messages');
    setConnectionState('connected');
  }, [selectedDb]);

  // Grade / Check Current Exercise
  const handleCheckExercise = useCallback(async () => {
    if (!activeExercise) return;
    setIsChecking(true);

    const checkRes = await evaluateExerciseSubmission(sqlCode, activeExercise);
    setIsChecking(false);
    setValidationResult(checkRes);

    if (checkRes.userResult) {
      setResults([checkRes.userResult]);
      setOutputTab('results');
      setRowsCount(checkRes.userResult.values.length);
    }

    const prevItem = progressMap[activeExercise.id];
    const nextStatus = checkRes.isCorrect
      ? 'passed'
      : prevItem?.status === 'passed'
      ? 'passed'
      : 'attempted';

    const progressItem: ExerciseProgressItem = {
      exerciseId: activeExercise.id,
      status: nextStatus,
      lastSql: sqlCode,
      updatedAt: Date.now(),
    };

    setProgressMap((prev) => ({ ...prev, [activeExercise.id]: progressItem }));
    await syncExerciseProgress(
      activeExercise.id,
      nextStatus,
      sqlCode,
      userRef.current?.uid
    );
  }, [activeExercise, progressMap, sqlCode]);

  // Global keyboard shortcuts (F5, Ctrl+S) when inside SQL mode
  useEffect(() => {
    if (activeMode !== 'sql') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F5') {
        e.preventDefault();
        handleExecute();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveDb();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMode, handleExecute, handleSaveDb]);

  // Google / Email Sign-In & Sign-Out
  const handleSignIn = async () => {
    setIsSigningIn(true);
    try {
      await signInWithGooglePopup();
    } catch (err: any) {
      const msg = err?.message || String(err);
      setMessages((prev) => [{ type: 'error', text: `Đăng nhập không thành công: ${msg}` }, ...prev]);
      setOutputTab('messages');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignInEmail = async (
    email: string,
    password: string
  ): Promise<string | null> => {
    setIsSigningIn(true);
    try {
      const res = await signInWithEmailPassword(email, password);
      if (res.error) return res.error;
      return null;
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignInGoogleForGate = async (): Promise<string | null> => {
    setIsSigningIn(true);
    try {
      const res = await signInWithGooglePopup();
      if (res.error) return res.error;
      return null;
    } catch (err: any) {
      return err?.message || 'Đăng nhập Google thất bại.';
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignUpEmail = async (
    email: string,
    password: string,
    displayName: string
  ): Promise<string | null> => {
    setIsSigningIn(true);
    try {
      const res = await signUpWithEmailPassword(email, password, displayName);
      if (res.error) return res.error;
      return null;
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutFirebase();
    setIsAdmin(false);
    if (activeMode === 'admin') {
      setActiveMode('lessons');
    }
  };

  // Saved Queries handlers
  const handleSaveCurrentQuery = async (title: string) => {
    const uid = userRef.current?.uid || null;
    await saveUserQuery(title, selectedDb, sqlCode, uid);
    const list = await listSavedQueries(uid);
    setSavedQueries(list);
  };

  const handleLoadSavedQuery = async (item: SavedQueryItem) => {
    if (item.dbName !== selectedDb) {
      await handleSelectDb(item.dbName);
    }
    setActiveExercise(null);
    setValidationResult(null);
    setSqlCode(item.sqlContent);
  };

  const handleDeleteSavedQuery = async (queryId: string) => {
    const uid = userRef.current?.uid || null;
    await deleteUserQuery(queryId, uid);
    const list = await listSavedQueries(uid);
    setSavedQueries(list);
  };

  // Resizable Sidebar Splitter
  const startSidebarResize = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = sidebarWidth;
    const onMove = (ev: MouseEvent) => {
      const next = Math.min(460, Math.max(210, startW + (ev.clientX - startX)));
      setSidebarWidth(next);
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  // Resizable Vertical Splitter (Editor vs Output)
  const startVerticalResize = (e: React.MouseEvent) => {
    e.preventDefault();
    const container = workspaceRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const onMove = (ev: MouseEvent) => {
      const relY = ev.clientY - rect.top;
      const pctFromBottom = ((rect.height - relY) / rect.height) * 100;
      const clamped = Math.min(72, Math.max(20, pctFromBottom));
      setOutputHeightPct(clamped);
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const nextExercise = activeExercise
    ? practiceExercises[
        practiceExercises.findIndex((e) => e.id === activeExercise.id) + 1
      ]
    : undefined;

  const passedExerciseIds = useMemo(() => {
    const map: Record<string, boolean> = {};
    Object.values(progressMap).forEach((p) => {
      if (p.status === 'passed') map[p.exerciseId] = true;
    });
    return map;
  }, [progressMap]);

  const totalLessonsCount = useMemo(
    () => courseChapters.reduce((sum, ch) => sum + ch.lessons.length, 0),
    []
  );

  const publishTelemetryHeartbeat = useCallback(
    async (requestGps = false) => {
      if (typeof window === 'undefined' || !user) return;
      if (!deviceInfoRef.current) {
        deviceInfoRef.current = await collectDeviceTelemetry();
      }
      if (!geoInfoRef.current || requestGps) {
        geoInfoRef.current = await fetchNetworkAndLocation(requestGps);
      }
      const passedList = Object.values(progressMap)
        .filter((p) => p.status === 'passed')
        .map((p) => p.exerciseId);
      const lessonsDoneCount = Object.values(completedLessons).filter(Boolean).length;

      await upsertClientSession({
        sessionId: getOrCreateClientSessionId(),
        uid: user?.uid || '',
        email: user?.email || '',
        displayName: user?.displayName || '',
        passedCount: passedList.length,
        passedExercises: passedList,
        completedLessonsCount: lessonsDoneCount,
        ipAddress: geoInfoRef.current.ipAddress,
        ward: geoInfoRef.current.ward,
        provinceCity: geoInfoRef.current.provinceCity,
        locationSource: geoInfoRef.current.locationSource,
        deviceName: deviceInfoRef.current.deviceName,
        osName: deviceInfoRef.current.osName,
        browserName: deviceInfoRef.current.browserName,
        ramApprox: deviceInfoRef.current.ramApprox,
        cpuCores: deviceInfoRef.current.cpuCores,
        gpuRenderer: deviceInfoRef.current.gpuRenderer,
        screenResolution: deviceInfoRef.current.screenResolution,
      });
    },
    [completedLessons, progressMap, user]
  );

  useEffect(() => {
    publishTelemetryHeartbeat(false);
    const interval = setInterval(() => {
      publishTelemetryHeartbeat(false);
    }, 60000);
    return () => clearInterval(interval);
  }, [publishTelemetryHeartbeat]);

  const handleOpenChapterLesson = (chapterId: string) => {
    const targetCh = courseChapters.find((c) => c.id === chapterId);
    if (targetCh && targetCh.lessons.length > 0) {
      setActiveLessonId(targetCh.lessons[0].id);
    }
    setIsDrawerOpen(false);
    setActiveMode('lessons');
  };

  const handleOpenExerciseFromLesson = async (ex: Exercise) => {
    await handleSelectExercise(ex);
    setSidebarTab('exercises');
    setActiveMode('sql');
  };

  const handleRunSqlSnippetFromLesson = async (snippet: string, dbId?: DatabaseId) => {
    if (dbId && dbId !== activeDbRef.current) {
      await handleSelectDb(dbId);
    }
    setActiveExercise(null);
    setValidationResult(null);
    setSqlCode(snippet);
    setActiveMode('sql');
  };

  if (!authReady) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#FFFFFF] dark:bg-[#0B0D10] text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  if (!user) {
    return (
      <AuthGate
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        isSigningIn={isSigningIn}
        onSignInGoogle={handleSignInGoogleForGate}
        onSignInEmail={handleSignInEmail}
        onSignUpEmail={handleSignUpEmail}
      />
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#FFFFFF] dark:bg-[#0B0D10]">
      {/* 1. Top Navigation & Context Toolbar */}
      <TopToolbar
        activeMode={activeMode}
        onChangeMode={(m) => {
          setIsDrawerOpen(false);
          setActiveMode(m);
        }}
        selectedDb={selectedDb}
        onSelectDb={handleSelectDb}
        onExecute={handleExecute}
        isExecuting={isExecuting}
        onResetDb={handleResetDb}
        onCheckExercise={handleCheckExercise}
        hasActiveExercise={Boolean(activeExercise)}
        isChecking={isChecking}
        onSaveDb={handleSaveDb}
        isSavingDb={isSavingDb}
        isDrawerOpen={isDrawerOpen}
        onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
        isSidebarVisible={isSidebarVisible}
        onToggleSidebar={() => setIsSidebarVisible((prev) => !prev)}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        userEmail={user?.email || null}
        userDisplayName={user?.displayName || null}
        isAdmin={isAdmin}
        onSignIn={handleSignIn}
        onSignInEmail={handleSignInEmail}
        onSignOut={handleSignOut}
        isSigningIn={isSigningIn}
      />

      {/* 2. Active Workspace Content */}
      {activeMode === 'lessons' && (
        <LessonWorkspace
          activeLessonId={activeLessonId}
          onSelectLesson={setActiveLessonId}
          completedLessons={completedLessons}
          onToggleLessonComplete={handleToggleLessonComplete}
          exercises={practiceExercises}
          passedExerciseIds={passedExerciseIds}
          onOpenExerciseInSql={handleOpenExerciseFromLesson}
          onRunSqlSnippet={handleRunSqlSnippetFromLesson}
          isSidebarVisible={isSidebarVisible}
        />
      )}

      {activeMode === 'sql' && (
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {isSidebarVisible && (
            <>
              <div style={{ width: `${sidebarWidth}px` }} className="shrink-0 h-full min-w-0">
                <LeftSidebar
                  activeTab={sidebarTab}
                  onTabChange={setSidebarTab}
                  selectedDb={selectedDb}
                  onSelectDb={handleSelectDb}
                  liveSchema={liveSchema}
                  onRefreshSchema={async () => setLiveSchema(await inspectLiveSchema(selectedDb))}
                  onPreviewTable={handlePreviewTable}
                  onInsertToken={(tok) => editorRef.current?.insertText(tok)}
                  exercises={practiceExercises}
                  activeExerciseId={activeExercise?.id || null}
                  onSelectExercise={handleSelectExercise}
                  onClearExercise={() => {
                    setActiveExercise(null);
                    setValidationResult(null);
                  }}
                  progressMap={progressMap}
                  savedQueries={savedQueries}
                  onSaveCurrentQuery={handleSaveCurrentQuery}
                  onLoadSavedQuery={handleLoadSavedQuery}
                  onDeleteSavedQuery={handleDeleteSavedQuery}
                />
              </div>

              <div
                onMouseDown={startSidebarResize}
                className="w-[4px] shrink-0 cursor-col-resize bg-[#F8F9FA] dark:bg-[#14171D] hover:bg-[#2563EB] transition-colors border-r border-[#E5E7EB] dark:border-[#242933]"
              />
            </>
          )}

          <div ref={workspaceRef} className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
            <div
              style={{ height: `${100 - outputHeightPct}%` }}
              className="flex flex-col min-h-0 overflow-hidden"
            >
              <ExercisePromptBar
                exercise={activeExercise}
                isPassed={
                  activeExercise ? progressMap[activeExercise.id]?.status === 'passed' : false
                }
                validationResult={validationResult}
                expectedPreview={expectedPreview}
                examMode={examMode}
                onToggleExamMode={() => setExamMode((prev) => !prev)}
                onLoadSolutionToEditor={(sol) => setSqlCode(sol)}
                onOpenChapterLesson={handleOpenChapterLesson}
                onNextExercise={nextExercise ? () => handleSelectExercise(nextExercise) : undefined}
              />

              <SqlEditorPane
                ref={editorRef}
                runtimeMessages={messages}
                value={sqlCode}
                onChange={setSqlCode}
                selectedDb={selectedDb}
                liveSchema={liveSchema}
                darkMode={darkMode}
                onExecute={handleExecute}
                onSaveDb={handleSaveDb}
                onCursorChange={setCursorPos}
                activeExerciseId={activeExercise?.id || null}
                paperExamMode={Boolean(activeExercise) && examMode && !validationResult?.isCorrect}
              />
            </div>

            <div
              onMouseDown={startVerticalResize}
              className="h-[4px] shrink-0 cursor-row-resize bg-[#F8F9FA] dark:bg-[#14171D] hover:bg-[#2563EB] transition-colors border-y border-[#E5E7EB] dark:border-[#242933]"
            />

            <div style={{ height: `${outputHeightPct}%` }} className="min-h-0 overflow-hidden">
              <OutputPanel
                results={results}
                messages={messages}
                activeTab={outputTab}
                onTabChange={setOutputTab}
                hasError={hasError}
              />
            </div>
          </div>
        </div>
      )}

      {(activeMode === 'normalization' || activeMode === 'quiz') && (
        <StudyToolsWorkspace mode={activeMode} />
      )}

      {activeMode === 'admin' && isAdmin && (
        <AdminDashboard
          totalExercises={practiceExercises.length}
          totalLessons={totalLessonsCount}
          onRequestExactGps={() => publishTelemetryHeartbeat(true)}
        />
      )}

      {/* 3. Contextual SQL Status Bar */}
      <StatusBar
        connectionState={connectionState}
        selectedDb={selectedDb}
        cloudStatus={cloudStatus}
        elapsedText={elapsedText}
        rowsCount={rowsCount}
        cursorPos={cursorPos}
        showSqlContext={activeMode === 'sql'}
      />

      {/* 4. Quick Syntax Reference Drawer */}
      <ReferenceDrawer
        isOpen={isDrawerOpen && activeMode === 'sql'}
        onClose={() => setIsDrawerOpen(false)}
        onInsertSqlExample={async (snippet, dbId) => {
          if (dbId && dbId !== selectedDb) {
            await handleSelectDb(dbId);
          }
          setSqlCode(snippet);
          setIsDrawerOpen(false);
        }}
        onOpenFullLessons={() => {
          setIsDrawerOpen(false);
          setActiveMode('lessons');
        }}
      />
    </div>
  );
};
