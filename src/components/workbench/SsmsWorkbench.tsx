'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  isFirebaseConfigured,
  signInWithGooglePopup,
  signOutFirebase,
  subscribeToAuthChanges,
} from '@/services/firebase';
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

import { TopToolbar } from './TopToolbar';
import { LeftSidebar } from './LeftSidebar';
import { ExercisePromptBar } from './ExercisePromptBar';
import { SqlEditorHandle, SqlEditorPane } from './SqlEditorPane';
import { OutputPanel } from './OutputPanel';
import { StatusBar } from './StatusBar';
import { ReferenceDrawer } from './ReferenceDrawer';

export const SsmsWorkbench: React.FC = () => {
  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Active DB & Schema
  const [selectedDb, setSelectedDb] = useState<DatabaseId>('QL_SinhVien');
  const [liveSchema, setLiveSchema] = useState<LiveTableInfo[]>([]);
  const [hasUnsavedSnapshot, setHasUnsavedSnapshot] = useState(false);

  // Sidebar & Layout state
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [sidebarTab, setSidebarTab] = useState<'explorer' | 'exercises' | 'saved'>('exercises');
  const [sidebarWidth, setSidebarWidth] = useState(275);
  const [outputHeightPct, setOutputHeightPct] = useState(40); // % of workspace
  const [darkMode, setDarkMode] = useState(false);

  // Exercise state
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(practiceExercises[0]);
  const [progressMap, setProgressMap] = useState<Record<string, ExerciseProgressItem>>({});
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [expectedPreview, setExpectedPreview] = useState<QueryResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  // Editor & Execution state
  const [sqlCode, setSqlCode] = useState<string>(
    `-- Bài tập EX-01: Truy vấn toàn bộ quan hệ SinhVien\nSELECT * FROM SinhVien;`
  );
  const [results, setResults] = useState<QueryResult[]>([]);
  const [messages, setMessages] = useState<ConsoleMessage[]>([
    { type: 'info', text: 'Connected to LOCALHOST\\SQLEXPRESS (SQLite WASM + T-SQL Adapter).' },
  ]);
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
    label: 'Local Mode (Not signed in)',
  });

  // Reference Drawer (hidden by default)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerFocusChapter, setDrawerFocusChapter] = useState<string | null>(null);

  // Refs
  const editorRef = useRef<SqlEditorHandle | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const activeDbRef = useRef<DatabaseId>(selectedDb);
  const userRef = useRef<User | null>(user);
  const dirtyRef = useRef<boolean>(hasUnsavedSnapshot);

  useEffect(() => {
    activeDbRef.current = selectedDb;
  }, [selectedDb]);
  useEffect(() => {
    userRef.current = user;
  }, [user]);
  useEffect(() => {
    dirtyRef.current = hasUnsavedSnapshot;
  }, [hasUnsavedSnapshot]);

  // Restore theme preference (SSMS Light default)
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
  }, []);

  const handleToggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ssms_workbench_theme', next ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', next);
    }
  };

  // Load DB (from Cloud Snapshot -> IndexedDB -> Seed SQL)
  const initializeDbWithSnapshot = useCallback(
    async (dbId: DatabaseId, uid?: string | null) => {
      cancelPendingSnapshotAutoSave();
      const snapshot = await loadDatabaseSnapshot(dbId, uid);
      if (snapshot) {
        await loadDatabaseFromBinary(dbId, snapshot.bytes);
        setMessages((prev) => [
          ...prev,
          {
            type: 'info',
            text: `Loaded '${dbId}' from ${
              snapshot.source === 'cloud' ? 'Cloud Firestore' : 'local IndexedDB'
            } snapshot (${(snapshot.bytes.byteLength / 1024).toFixed(1)} KB).`,
          },
        ]);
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

      if (fbUser) {
        setCloudStatus({ state: 'synced', label: 'Cloud: Synced' });
      } else {
        setCloudStatus({
          state: 'local',
          label: isFirebaseConfigured
            ? 'Local Mode (Not signed in)'
            : 'Local Mode (Offline)',
        });
      }

      const [prog, queries] = await Promise.all([
        loadAllExerciseProgress(uid),
        listSavedQueries(uid),
      ]);
      setProgressMap(prog);
      setSavedQueries(queries);

      await initializeDbWithSnapshot(activeDbRef.current, uid);
    });

    return () => {
      cancelPendingSnapshotAutoSave();
      unsub();
    };
  }, [initializeDbWithSnapshot]);

  // Compute expected preview whenever active exercise changes
  useEffect(() => {
    if (!activeExercise) {
      setExpectedPreview(null);
      return;
    }
    let mounted = true;
    computeExpectedPreview(activeExercise).then((res) => {
      if (mounted) setExpectedPreview(res);
    });
    return () => {
      mounted = false;
    };
  }, [activeExercise]);

  // Snapshot Save Routine
  const performSnapshotSave = useCallback(
    async (dbIdToSave: DatabaseId, isManual = false) => {
      const uid = userRef.current?.uid || null;
      const bytes = exportActiveDatabaseBinary();
      if (!bytes) return;

      if (uid) {
        setCloudStatus({ state: 'saving', label: 'Cloud: Saving...' });
      }
      if (isManual) setIsSavingDb(true);

      const res = await saveDatabaseSnapshot(dbIdToSave, bytes, uid);
      setIsSavingDb(false);
      setHasUnsavedSnapshot(false);

      if (!res.ok) {
        setCloudStatus({
          state: 'error',
          label: 'Sync Error',
          errorDetail: res.errorMessage,
        });
        if (res.errorMessage) {
          setMessages((prev) => [
            ...prev,
            { type: 'warning', text: `[Sync Warning] ${res.errorMessage}` },
          ]);
        }
        return;
      }

      if (res.target === 'cloud') {
        setCloudStatus({
          state: 'synced',
          label: `Cloud: Synced (${res.timestampStr})`,
          lastSyncedAt: res.timestampStr,
        });
        if (isManual) {
          setMessages((prev) => [
            ...prev,
            {
              type: 'success',
              text: `Saved '${dbIdToSave}' snapshot (${(res.sizeBytes / 1024).toFixed(1)} KB) to Cloud Firestore.`,
            },
          ]);
        }
      } else {
        setCloudStatus({
          state: 'local',
          label: `Local Mode (Saved ${res.timestampStr})`,
        });
        if (isManual) {
          setMessages((prev) => [
            ...prev,
            {
              type: 'info',
              text: `Saved '${dbIdToSave}' snapshot (${(res.sizeBytes / 1024).toFixed(1)} KB) locally to IndexedDB.`,
            },
          ]);
        }
      }
    },
    []
  );

  // Switch database
  const handleSelectDb = useCallback(
    async (nextDb: DatabaseId) => {
      if (nextDb === selectedDb) return;
      if (dirtyRef.current) {
        cancelPendingSnapshotAutoSave();
        await performSnapshotSave(selectedDb, false);
      }
      setSelectedDb(nextDb);
      setResults([]);
      setRowsCount(null);
      setElapsedText('');
      await initializeDbWithSnapshot(nextDb, userRef.current?.uid || null);
    },
    [selectedDb, initializeDbWithSnapshot, performSnapshotSave]
  );

  // Execute SQL (handles selection-only execution & T-SQL Adapter)
  const handleExecute = useCallback(async () => {
    const execInfo = editorRef.current?.getExecutableSql() || {
      sql: sqlCode,
      isSelection: false,
    };
    const targetSql = execInfo.sql;
    if (!targetSql.trim()) return;

    setIsExecuting(true);
    setConnectionState('executing');

    try {
      const res = await executeTSql(targetSql, activeDbRef.current);

      if (res.switchedDatabase && res.switchedDatabase !== activeDbRef.current) {
        await handleSelectDb(res.switchedDatabase);
      }

      setResults(res.results);
      setMessages(res.messages);
      setHasError(!res.success);
      setConnectionState(res.success ? 'success' : 'error');
      setElapsedText(res.formattedElapsed);
      setRowsCount(res.totalRowsAffected);

      // Switch output tab cleanly like SSMS
      if (!res.success || res.results.length === 0) {
        setOutputTab('messages');
      } else {
        setOutputTab('results');
      }

      // Refresh Object Explorer & trigger 1.5s debounced auto-save ONLY on schema/data mutations
      if (res.hasMutatedSchemaOrData) {
        setHasUnsavedSnapshot(true);
        const updatedSchema = await inspectLiveSchema(activeDbRef.current);
        setLiveSchema(updatedSchema);

        const dbForSave = activeDbRef.current;
        scheduleSnapshotAutoSave(() => performSnapshotSave(dbForSave, false), 1500);
      }
    } catch (err: any) {
      setHasError(true);
      setConnectionState('error');
      setOutputTab('messages');
      setMessages([
        {
          type: 'error',
          text: `Engine Error: ${err?.message || String(err)}`,
        },
      ]);
    } finally {
      setIsExecuting(false);
    }
  }, [sqlCode, handleSelectDb, performSnapshotSave]);

  // Manual Save DB (Ctrl+S)
  const handleSaveDb = useCallback(async () => {
    cancelPendingSnapshotAutoSave();
    await performSnapshotSave(activeDbRef.current, true);
  }, [performSnapshotSave]);

  // Reset DB
  const handleResetDb = useCallback(async () => {
    const targetDb = activeDbRef.current;
    if (
      !window.confirm(
        `Khôi phục dữ liệu mẫu gốc cho '${targetDb}'? Mọi thay đổi bảng/dữ liệu trên DB này sẽ được đặt lại.`
      )
    ) {
      return;
    }
    cancelPendingSnapshotAutoSave();
    await resetDatabaseSnapshot(targetDb, userRef.current?.uid || null);
    await initDatabaseFromSeed(targetDb);
    const schema = await inspectLiveSchema(targetDb);
    setLiveSchema(schema);
    setResults([]);
    setRowsCount(null);
    setHasError(false);
    setHasUnsavedSnapshot(false);
    setConnectionState('connected');
    setOutputTab('messages');
    setMessages([
      {
        type: 'success',
        text: `Database '${targetDb}' has been reset to original seed state.`,
      },
    ]);
    if (userRef.current) {
      setCloudStatus({ state: 'synced', label: 'Cloud: Reset & Synced' });
    }
  }, []);

  // Auto-grade active exercise
  const handleCheckExercise = useCallback(async () => {
    if (!activeExercise) return;
    setIsChecking(true);

    try {
      const execInfo = editorRef.current?.getExecutableSql();
      const submissionSql = execInfo?.isSelection ? execInfo.sql : sqlCode;
      const res = await evaluateExerciseSubmission(submissionSql, activeExercise);

      setValidationResult(res);

      const nextStatus = res.isCorrect ? 'passed' : 'attempted';
      const uid = userRef.current?.uid || null;
      await syncExerciseProgress(activeExercise.id, nextStatus, submissionSql, uid);
      const updatedProg = await loadAllExerciseProgress(uid);
      setProgressMap(updatedProg);

      if (res.userResult) {
        setResults([res.userResult]);
        setRowsCount(res.userResult.values.length);
        setOutputTab('results');
      }
      setMessages([
        {
          type: res.isCorrect ? 'success' : 'error',
          text: `${res.message}${res.diagnosticDetails ? `\n${res.diagnosticDetails}` : ''}`,
        },
      ]);
    } catch (err: any) {
      setOutputTab('messages');
      setMessages([
        {
          type: 'error',
          text: `Lỗi chấm bài: ${err?.message || String(err)}`,
        },
      ]);
    } finally {
      setIsChecking(false);
    }
  }, [activeExercise, sqlCode]);

  // Global Keyboard Shortcuts: F5, Ctrl/Cmd+Enter, Ctrl/Cmd+S
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F5') {
        e.preventDefault();
        handleExecute();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleExecute();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveDb();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleExecute, handleSaveDb]);

  // Select Exercise
  const handleSelectExercise = async (ex: Exercise) => {
    setActiveExercise(ex);
    setValidationResult(null);
    const prevSavedSql = progressMap[ex.id]?.lastSql;
    setSqlCode(
      prevSavedSql ||
        `-- ${ex.id}: ${ex.title}\n-- Viết truy vấn T-SQL bên dưới rồi nhấn Execute (F5) hoặc Chấm bài:\n`
    );
    if (ex.database !== selectedDb) {
      await handleSelectDb(ex.database);
    }
  };

  // Preview table TOP 100 from Object Explorer
  const handlePreviewTable = async (tableName: string) => {
    const previewQuery = `SELECT TOP 100 * FROM [${tableName}];`;
    setSqlCode(previewQuery);
    setIsExecuting(true);
    setConnectionState('executing');
    const res = await executeTSql(previewQuery, selectedDb);
    setResults(res.results);
    setMessages(res.messages);
    setHasError(!res.success);
    setConnectionState(res.success ? 'success' : 'error');
    setElapsedText(res.formattedElapsed);
    setRowsCount(res.totalRowsAffected);
    setIsExecuting(false);
    setOutputTab(res.results.length > 0 ? 'results' : 'messages');
  };

  // Auth handlers
  const handleSignIn = async () => {
    setIsSigningIn(true);
    const res = await signInWithGooglePopup();
    setIsSigningIn(false);
    if (res.error) {
      setOutputTab('messages');
      setMessages((prev) => [...prev, { type: 'warning', text: res.error! }]);
    }
  };

  const handleSignOut = async () => {
    await signOutFirebase();
    setMessages((prev) => [
      ...prev,
      { type: 'info', text: 'Signed out. Switched to Local Mode (IndexedDB).' },
    ]);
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
      const next = Math.min(480, Math.max(200, startW + (ev.clientX - startX)));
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

  // Find next exercise helper
  const nextExercise = activeExercise
    ? practiceExercises[
        practiceExercises.findIndex((e) => e.id === activeExercise.id) + 1
      ]
    : undefined;

  const userLabel = user?.email || 'sa';

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-white dark:bg-[#1E1E1E]">
      {/* 1. Top Toolbar (~38px) */}
      <TopToolbar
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
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        isSigningIn={isSigningIn}
      />

      {/* 2. Middle Split-Pane Workbench Area */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Sidebar + Drag Handle */}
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

            {/* Horizontal Drag Splitter */}
            <div
              onMouseDown={startSidebarResize}
              title="Kéo để thay đổi chiều rộng Sidebar"
              className="w-[4px] shrink-0 cursor-col-resize bg-[#EAEAEA] dark:bg-[#2D2D30] hover:bg-[#0078D4] transition-colors border-r border-[#CCCCCC] dark:border-[#3C3C3C]"
            />
          </>
        )}

        {/* Main Workspace: Top Half (Exercise Bar + Editor) / Bottom Half (Results & Messages) */}
        <div ref={workspaceRef} className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          {/* Top Workspace Portion */}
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
              onLoadSolutionToEditor={(sol) => setSqlCode(sol)}
              onOpenSyntaxReference={(chId) => {
                setDrawerFocusChapter(chId);
                setIsDrawerOpen(true);
              }}
              onNextExercise={nextExercise ? () => handleSelectExercise(nextExercise) : undefined}
            />

            <SqlEditorPane
              ref={editorRef}
              value={sqlCode}
              onChange={setSqlCode}
              selectedDb={selectedDb}
              liveSchema={liveSchema}
              darkMode={darkMode}
              onExecute={handleExecute}
              onSaveDb={handleSaveDb}
              onCursorChange={setCursorPos}
              userLabel={userLabel}
              activeExerciseId={activeExercise?.id || null}
            />
          </div>

          {/* Vertical Drag Splitter */}
          <div
            onMouseDown={startVerticalResize}
            title="Kéo để thay đổi tỷ lệ Editor / Results"
            className="h-[5px] shrink-0 cursor-row-resize bg-[#EAEAEA] dark:bg-[#2D2D30] hover:bg-[#0078D4] transition-colors border-y border-[#CCCCCC] dark:border-[#3C3C3C]"
          />

          {/* Bottom Workspace Portion (Output Panel) */}
          <div
            style={{ height: `${outputHeightPct}%` }}
            className="min-h-0 overflow-hidden"
          >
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

      {/* 3. Bottom Status Bar (~24px) */}
      <StatusBar
        connectionState={connectionState}
        selectedDb={selectedDb}
        userLabel={userLabel}
        cloudStatus={cloudStatus}
        elapsedText={elapsedText}
        rowsCount={rowsCount}
        cursorPos={cursorPos}
      />

      {/* 4. Slide-over Cheat-Sheet & Theory Drawer (Hidden by default) */}
      <ReferenceDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        focusChapterId={drawerFocusChapter}
        onInsertSqlExample={async (snippet, dbId) => {
          if (dbId && dbId !== selectedDb) {
            await handleSelectDb(dbId);
          }
          setSqlCode(snippet);
          setIsDrawerOpen(false);
        }}
      />
    </div>
  );
};
