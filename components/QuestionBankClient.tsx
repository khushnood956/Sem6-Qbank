"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Moon,
  Printer,
  Search,
  Sun,
  X,
} from "lucide-react";
import type { CategoryKind, QuestionBlock, SubjectData } from "@/lib/parseQuestions";

interface QuestionBankClientProps {
  subjects: SubjectData[];
}

const STORAGE_KEY_PRACTICED = "sem6_qb_practiced_v1";
const STORAGE_KEY_THEME = "sem6_qb_theme_v1";

type FilterKind = "all" | CategoryKind;

const FILTER_OPTIONS: { value: FilterKind; label: string }[] = [
  { value: "all", label: "All" },
  { value: "theory", label: "Theory" },
  { value: "lab", label: "Lab" },
  { value: "assignments", label: "Assignments" },
  { value: "finals", label: "Finals 24–26" },
];

const emptySubscribe = () => () => {};

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("sem6-qb-storage", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("sem6-qb-storage", callback);
  };
}

function getPracticedSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY_PRACTICED) ?? "{}";
  } catch {
    return "{}";
  }
}

function getThemeSnapshot(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_THEME) === "dark";
  } catch {
    return false;
  }
}

export default function QuestionBankClient({ subjects }: QuestionBankClientProps) {
  const [activeSubjectId, setActiveSubjectId] = useState<string>(
    subjects[0]?.id ?? "awt"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [searchAllSubjects, setSearchAllSubjects] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<FilterKind>("all");
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});

  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const practicedRaw = useSyncExternalStore(subscribeStorage, getPracticedSnapshot, () => "{}");
  const darkMode = useSyncExternalStore(subscribeStorage, getThemeSnapshot, () => false);

  const practicedIds = useMemo<Record<string, boolean>>(() => {
    try {
      return JSON.parse(practicedRaw);
    } catch {
      return {};
    }
  }, [practicedRaw]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleTheme = () => {
    const next = !darkMode;
    try {
      localStorage.setItem(STORAGE_KEY_THEME, next ? "dark" : "light");
      window.dispatchEvent(new Event("sem6-qb-storage"));
    } catch {
      // Ignore storage errors
    }
  };

  const togglePracticed = (id: string) => {
    const next = { ...practicedIds, [id]: !practicedIds[id] };
    if (!next[id]) delete next[id];
    try {
      localStorage.setItem(STORAGE_KEY_PRACTICED, JSON.stringify(next));
      window.dispatchEvent(new Event("sem6-qb-storage"));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalBlocks = useMemo(
    () => subjects.reduce((acc, s) => acc + s.blocks.length, 0),
    [subjects]
  );

  const totalPracticed = useMemo(
    () => Object.values(practicedIds).filter(Boolean).length,
    [practicedIds]
  );

  const activeSubject = useMemo(
    () => subjects.find((s) => s.id === activeSubjectId) ?? subjects[0],
    [subjects, activeSubjectId]
  );

  const visibleEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const pool: { subject: SubjectData; block: QuestionBlock }[] = [];

    const sourceSubjects =
      searchAllSubjects && q.length > 0
        ? subjects
        : activeSubject
          ? [activeSubject]
          : [];

    for (const subj of sourceSubjects) {
      for (const block of subj.blocks) {
        if (categoryFilter !== "all" && block.category !== categoryFilter) {
          continue;
        }
        if (q) {
          const haystack = `${subj.name} ${block.title} ${block.markdown}`.toLowerCase();
          if (!haystack.includes(q)) continue;
        }
        pool.push({ subject: subj, block });
      }
    }
    return pool;
  }, [subjects, activeSubject, searchQuery, searchAllSubjects, categoryFilter]);

  const activeSubjectPracticed = useMemo(() => {
    if (!activeSubject) return 0;
    return activeSubject.blocks.filter((b) => practicedIds[b.id]).length;
  }, [activeSubject, practicedIds]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header
        className="sticky top-0 z-20 border-b px-4 sm:px-6 py-3"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3 min-w-0">
            <span className="font-mono text-xs uppercase tracking-widest px-1.5 py-0.5 border rounded"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              SEM 6
            </span>
            <h1 className="text-sm sm:text-base font-semibold tracking-tight truncate">
              Finals Question Bank
            </h1>
            <span
              className="hidden md:inline font-mono text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              2024–2026 · Questions Only
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className="hidden sm:flex items-center gap-2 font-mono text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              <span>
                {hydrated ? totalPracticed : 0}/{totalBlocks} practiced
              </span>
              <div
                className="w-20 h-1.5 rounded-full overflow-hidden"
                style={{ backgroundColor: "var(--surface-subtle)" }}
              >
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${totalBlocks ? ((hydrated ? totalPracticed : 0) / totalBlocks) * 100 : 0}%`,
                    backgroundColor: "var(--accent)",
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="p-1.5 rounded border hover:opacity-80 transition-opacity cursor-pointer"
              style={{ borderColor: "var(--border)" }}
              title="Print current view"
              aria-label="Print current view"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 rounded border hover:opacity-80 transition-opacity cursor-pointer"
              style={{ borderColor: "var(--border)" }}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-label="Toggle color theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        {/* Subject Sidebar */}
        <aside className="space-y-4">
          <div className="font-mono text-[11px] uppercase tracking-wider px-1"
            style={{ color: "var(--text-muted)" }}
          >
            Subjects ({subjects.length})
          </div>
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {subjects.map((subj) => {
              const isActive = subj.id === activeSubjectId && !(searchAllSubjects && searchQuery.trim());
              const doneCount = subj.blocks.filter((b) => practicedIds[b.id]).length;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => {
                    setActiveSubjectId(subj.id);
                    setSearchAllSubjects(false);
                  }}
                  className="shrink-0 lg:w-full text-left px-3 py-2 rounded border transition-colors cursor-pointer flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: isActive ? "var(--accent)" : "var(--surface)",
                    color: isActive ? "var(--accent-fg)" : "var(--text)",
                    borderColor: isActive ? "var(--accent)" : "var(--border)",
                  }}
                >
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-semibold">{subj.code}</div>
                    <div className="text-xs truncate opacity-80 hidden lg:block">
                      {subj.name.replace(/\s*\([^)]*\)$/, "")}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] opacity-75 shrink-0">
                    {hydrated ? `${doneCount}/` : ""}
                    {subj.blocks.length}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content Area */}
        <main className="min-w-0 space-y-5">
          {/* Subject Title + Controls */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  {searchAllSubjects && searchQuery.trim()
                    ? "Search across all subjects"
                    : activeSubject?.name}
                </h2>
                {!(searchAllSubjects && searchQuery.trim()) && activeSubject && (
                  <p
                    className="font-mono text-xs mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {hydrated ? activeSubjectPracticed : 0} of {activeSubject.blocks.length}{" "}
                    sections practiced
                  </p>
                )}
              </div>
            </div>

            {/* Search & Filter Row */}
            <div className="flex flex-col sm:flex-row gap-3 no-print">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter questions by topic, keyword, or formula..."
                  className="w-full pl-9 pr-8 py-2 text-sm rounded border outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                    color: "var(--text)",
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 hover:opacity-75 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
                  </button>
                )}
              </div>

              <label
                className="flex items-center gap-2 text-xs font-mono px-3 py-2 rounded border cursor-pointer select-none shrink-0"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <input
                  type="checkbox"
                  checked={searchAllSubjects}
                  onChange={(e) => setSearchAllSubjects(e.target.checked)}
                  className="accent-current"
                />
                All subjects
              </label>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 no-print">
              {FILTER_OPTIONS.map((opt) => {
                const selected = categoryFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setCategoryFilter(opt.value)}
                    className="px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer"
                    style={{
                      backgroundColor: selected ? "var(--accent)" : "var(--surface)",
                      color: selected ? "var(--accent-fg)" : "var(--text-muted)",
                      borderColor: selected ? "var(--accent)" : "var(--border)",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Cards */}
          {visibleEntries.length === 0 ? (
            <div
              className="border rounded p-8 text-center text-sm"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-muted)",
              }}
            >
              No matching questions found. Try clearing the search or switching filters.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleEntries.map(({ subject, block }) => {
                const isPracticed = Boolean(practicedIds[block.id]);
                const isCollapsed = Boolean(collapsedIds[block.id]);

                return (
                  <article
                    key={block.id}
                    className="border rounded transition-opacity"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                      opacity: isPracticed ? 0.78 : 1,
                    }}
                  >
                    {/* Card Header */}
                    <div
                      className="px-4 py-3 flex items-start sm:items-center justify-between gap-3 border-b"
                      style={{ borderColor: isCollapsed ? "transparent" : "var(--border)" }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleCollapse(block.id)}
                        className="flex items-start sm:items-center gap-2 text-left min-w-0 flex-1 cursor-pointer"
                      >
                        {isCollapsed ? (
                          <ChevronRight className="w-4 h-4 mt-0.5 sm:mt-0 shrink-0 opacity-60" />
                        ) : (
                          <ChevronDown className="w-4 h-4 mt-0.5 sm:mt-0 shrink-0 opacity-60" />
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="font-mono text-[11px] uppercase px-1.5 py-0.5 rounded border"
                              style={{
                                borderColor: "var(--border)",
                                color: "var(--text-muted)",
                              }}
                            >
                              {subject.code} · {block.categoryLabel}
                            </span>
                            <h3 className="text-sm font-semibold leading-snug">
                              {block.title}
                            </h3>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => togglePracticed(block.id)}
                        className="no-print shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-mono text-xs transition-colors cursor-pointer"
                        style={{
                          backgroundColor: isPracticed ? "var(--accent)" : "transparent",
                          color: isPracticed ? "var(--accent-fg)" : "var(--text-muted)",
                          borderColor: isPracticed ? "var(--accent)" : "var(--border)",
                        }}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {isPracticed ? "Practiced" : "Mark done"}
                      </button>
                    </div>

                    {/* Card Body */}
                    {!isCollapsed && (
                      <div className="px-4 sm:px-5 py-4 qb-prose overflow-x-auto">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm, remarkMath]}
                          rehypePlugins={[rehypeKatex]}
                        >
                          {block.markdown}
                        </ReactMarkdown>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Minimal Footer */}
      <footer
        className="border-t px-4 sm:px-6 py-4 text-xs font-mono no-print"
        style={{
          borderColor: "var(--border)",
          color: "var(--text-muted)",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>Semester 6 Finals Question Bank · Static Next.js Export</span>
          <span>Zero backend · Progress stored locally in browser</span>
        </div>
      </footer>
    </div>
  );
}
