import { useEffect } from "react";
import { loadResult } from "../services/storage";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { CheckCircle2, XCircle, ListChecks, ArrowLeft } from "lucide-react";

export default function Result() {
  const { user } = useAuth();
  const uid = user?.uid;
  const navigate = useNavigate();

  const data = uid ? loadResult(uid) : null;

  useEffect(() => {
    if (!uid || !data) {
      navigate("/", { replace: true });
    }
  }, [uid, data, navigate]);

  if (!uid || !data) return null;

  let correct = 0;
  data.answers.forEach((a, i) => {
    if (a === data.questions[i].correctAnswer) {
      correct++;
    }
  });

  return (
    <div className="h-auto w-full lg:w-250 flex mt-20 justify-center  px-4">
      <div className="w-full max-w-md bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Hasil Quiz</h1>
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <ListChecks className="text-blue-500" size={22} />
              <span className="font-medium">Total Soal</span>
            </div>
            <span className="font-semibold">{data.questions.length}</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <ListChecks className="text-gray-600" size={22} />
              <span className="font-medium">Dijawab</span>
            </div>
            <span className="font-semibold">{data.answers.length}</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500" size={22} />
              <span className="font-medium">Benar</span>
            </div>
            <span className="font-semibold text-green-600">{correct}</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <XCircle className="text-red-500" size={22} />
              <span className="font-medium">Salah</span>
            </div>
            <span className="font-semibold text-red-600">
              {data.answers.length - correct}
            </span>
          </div>
        </div>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full
                   py-3 rounded-full font-semibold
                   bg-blue-500 text-white
                   hover:bg-blue-600 transition"
        >
          <ArrowLeft size={18} />
          Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}
