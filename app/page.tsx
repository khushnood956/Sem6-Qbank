import QuestionBankClient from "@/components/QuestionBankClient";
import { loadQuestionBank } from "@/lib/parseQuestions";

export default function HomePage() {
  const subjects = loadQuestionBank();
  return <QuestionBankClient subjects={subjects} />;
}
