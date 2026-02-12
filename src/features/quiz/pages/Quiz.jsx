/* eslint-disable react-hooks/exhaustive-deps */
import { useNavigate } from "react-router-dom";
import { clearQuiz, loadQuiz, saveQuiz, saveResult } from "../services/storage";
import { useEffect, useState } from "react";
import { fetchQuestions } from "../services/quizApi";
import { useAuth } from "../../auth/hooks/useAuth";
import QuizImg from "../../../assets/quiz.png";
import Loader from "../../../shared/components/Loader";

export default function Quiz() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const uid = user?.uid;

  const saved = loadQuiz(uid);

  const [questions, setQuestions] = useState(saved?.questions || []);
  const [index, setIndex] = useState(saved?.index || 0);
  const [answers, setAnswers] = useState(saved?.answers || []);
  const [time, setTime] = useState(saved?.time || 100);

  useEffect(() => {
    if (!saved) {
      fetchQuestions().then((q) => {
        setQuestions(q);
        saveQuiz({ questions: q, index: 0, answers: [], time: 100 });
      });
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          saveResult(uid, { questions, answers });
          clearQuiz(uid);
          navigate("/result");
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!uid) {
    navigate("/login");
    return null;
  }

  const answersQuestion = (option) => {
    const nextAnswers = [...answers, option];
    const nextIndex = index + 1;

    saveQuiz(uid, {
      questions,
      index: nextIndex,
      answers: nextAnswers,
      time,
    });

    if (nextIndex >= questions.length) {
      saveResult(uid, {
        questions,
        answers: nextAnswers,
      });
      clearQuiz(uid);
      navigate("/result");
      return;
    } else {
      setAnswers(nextAnswers);
      setIndex(nextIndex);
    }
  };

  if (!questions.length) return <Loader />;

  const q = questions[index];

  return (
    <>
      <div className="w-full relative lg:w-250 h-full p-5 z-10">
        <div className="w-full h-full p-5">
          <div className=" w-full h-full flex items-center justify-between">
            <span>
              Question {index + 1}/{questions.length}
            </span>
            <span>Waktu {time}s</span>
          </div>

          <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
            <div
              className="h-2 bg-blue-500 rounded-full transition-all"
              style={{
                width: `${((index + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <h2 className="text-xl font-bold mb-10">{q.question}</h2>

          <div className="flex items-center justify-center flex-wrap w-full h-full p-3 gap-8 ">
            {q.options.map((opt) => (
              <button
                key={opt}
                onClick={() => answersQuestion(opt)}
                className="text-xl w-full font-semibold border-2 p-3 rounded-full bg-white/10 backdrop-blur-lg "
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute top-132 z-0">
        <img src={QuizImg} alt="" className="scale-125" />
      </div>
    </>
  );
}
