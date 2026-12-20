import fs from "node:fs";
import path from "node:path";

export type CategoryKind = "theory" | "lab" | "finals" | "assignments";

export interface QuestionBlock {
  id: string;
  title: string;
  category: CategoryKind;
  categoryLabel: string;
  markdown: string;
}

export interface SubjectData {
  id: string;
  code: string;
  name: string;
  blocks: QuestionBlock[];
}

const SUBJECT_CODES: Record<string, string> = {
  "Advanced Web Technologies (AWT)": "AWT",
  "Computer Networks (CN)": "CN",
  "Introduction to Computer Vision (ICV)": "ICV",
  "Linear Algebra (LA)": "LA",
  "Mobile Application Development (MAD)": "MAD",
  "Theory of Automata (TOA)": "TOA",
};

function classifyCategory(heading: string): { kind: CategoryKind; label: string } {
  const lower = heading.toLowerCase();
  if (lower.includes("final") || lower.includes("terminal")) {
    return { kind: "finals", label: "Final Past Papers" };
  }
  if (lower.includes("lab")) {
    return { kind: "lab", label: "Lab Assignments" };
  }
  if (lower.includes("theory")) {
    return { kind: "theory", label: "Theory Assignments" };
  }
  return { kind: "assignments", label: "Assignments" };
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function loadQuestionBank(): SubjectData[] {
  const filePath = path.join(process.cwd(), "content", "questions.md");
  const raw = fs.readFileSync(filePath, "utf-8").replace(/\r\n/g, "\n");

  const lines = raw.split("\n");
  const subjects: SubjectData[] = [];

  let currentSubject: SubjectData | null = null;
  let currentCategory: { kind: CategoryKind; label: string } = {
    kind: "assignments",
    label: "Assignments",
  };
  let currentBlockTitle: string | null = null;
  let currentLines: string[] = [];

  const flushBlock = () => {
    if (!currentSubject) return;
    const body = currentLines.join("\n").trim();
    if (!body) {
      currentLines = [];
      return;
    }
    const title = currentBlockTitle || currentCategory.label;
    const id = `${currentSubject.code.toLowerCase()}-${slugify(title)}-${currentSubject.blocks.length + 1}`;
    currentSubject.blocks.push({
      id,
      title,
      category: currentCategory.kind,
      categoryLabel: currentCategory.label,
      markdown: body,
    });
    currentLines = [];
  };

  for (const line of lines) {
    if (line.startsWith("## ") && /^\#\# \d+\.\s+/.test(line)) {
      flushBlock();
      const name = line.replace(/^## \d+\.\s+/, "").trim();
      const code = SUBJECT_CODES[name] || name.slice(0, 4).toUpperCase();
      currentSubject = {
        id: code.toLowerCase(),
        code,
        name,
        blocks: [],
      };
      subjects.push(currentSubject);
      currentBlockTitle = null;
      continue;
    }

    if (!currentSubject) continue;

    if (line.startsWith("### ")) {
      flushBlock();
      const heading = line.replace(/^###\s+/, "").trim();
      currentCategory = classifyCategory(heading);
      currentBlockTitle = null;
      continue;
    }

    if (line.startsWith("#### ")) {
      flushBlock();
      currentBlockTitle = line.replace(/^####\s+/, "").trim();
      continue;
    }

    if (line.trim() === "---") {
      continue;
    }

    currentLines.push(line);
  }

  flushBlock();
  return subjects;
}
