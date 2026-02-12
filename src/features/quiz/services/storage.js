const quizKey = (uid) => `quizProgress_${uid}`;
const resultKey = (uid) => `quizResult${uid}`;

export const saveQuiz = (uid, data) => {
  if (!uid) return;
  localStorage.setItem(quizKey(uid), JSON.stringify(data));
};

export const loadQuiz = (uid) => {
  if (!uid) return null;
  const raw = localStorage.getItem(quizKey(uid));
  return raw ? JSON.parse(raw) : null;
};

export const clearQuiz = (uid) => {
  if (!uid) return;
  localStorage.removeItem(quizKey(uid));
};

export const saveResult = (uid, data) => {
  if (!uid) return;
  localStorage.setItem(resultKey(uid), JSON.stringify(data));
};

export const loadResult = (uid) => {
  if (!uid) return null;
  const raw = localStorage.getItem(resultKey(uid));
  return raw ? JSON.parse(raw) : null;
};

export const clearResult = (uid) => {
  if (!uid) return;
  localStorage.removeItem(resultKey(uid));
};
