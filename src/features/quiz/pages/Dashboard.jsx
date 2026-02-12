import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { loadQuiz } from "../services/storage";
import { useMemo } from "react";
import SectionImg from "../../../assets/section.png";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const uid = user?.uid;

  const hasResume = useMemo(() => {
    if (!uid) return false;
    return Boolean(loadQuiz(uid));
  }, [uid]);

  const handleQuiz = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    navigate("/quiz");
  };
  return (
    <div className="w-full h-auto mt-5 lg:h-auto flex items-center lg:justify-center flex-col">
      <h1 className="text-4xl lg:text-6xl font-bold">
        Hello {user?.displayName || user?.email || " "}
      </h1>
      <p className="w-100 md:w-150 text-center text-lg lg:text-xl mt-4 ">
        Welcome to Animal Quiz. Test your knowledge of the animal world with an
        exciting and fast quiz.
      </p>

      <img
        src={SectionImg}
        alt="Section"
        className="lg:w-200 md:scale-115 lg:scale-100 scale-150 lg:mt-0 mt-10"
      />

      <button
        onClick={handleQuiz}
        className="px-6 py-3  w-full  font-bold  text-lg mt-20 md:mt-15 lg:mt-2 bg-gray-300 hover:bg-gray-400 transition-all duration-300 cursor-po backdrop-blur-2xl border-2 border-black text-neutral-800  rounded-full"
      >
        {hasResume ? "Resume" : "Start"}
      </button>
    </div>
  );
}
