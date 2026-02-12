import { shuffle } from "../utils/shuffle";

export async function fetchQuestions() {
  const res = await fetch(
    "https://opentdb.com/api.php?amount=10&category=27&difficulty=medium&type=multiple&encode=url3986",
  );
  const data = await res.json();

  if (data.response_code !== 0) {
    throw new Error("Failed to fetch questions");
  }

  return data.results.map((q) => {
    const correct = decodeURIComponent(q.correct_answer);
    const incorrect = q.incorrect_answers.map((a) => decodeURIComponent(a));

    return {
      question: decodeURIComponent(q.question),
      correctAnswer: correct,
      options: shuffle([correct, ...incorrect]),
    };
  });
}
