import React, { useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { nextQuestion, previousQuestion } from "../redux/quiz";
import { FiClock, FiArrowLeft, FiArrowRight} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "../styles/quiz.scss";

const QuizPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentQuestionIndex, questions} = useSelector( (state) => state.quiz);
  const currentQuestion = questions[currentQuestionIndex];
  const [selectedOptions, setSelectedOptions] = useState({});
  const [time, setTime] = useState(600);
  const [finished, setFinished] = useState(false);
  const [timeOver, setTimeOver] = useState(false);
  const [answeredCount, setAnsweredCount] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime > 0) {
          return prevTime - 1;
        } else {
          clearInterval(timerRef.current);
          setTimeOver(true);
          setFinished(true);
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" + secs : secs} Min`;
  };

   const progress = (answeredCount / questions.length) * 100;

  const handleOptionSelect = (index) => {
    setSelectedOptions((prev) => {
      if (prev[currentQuestionIndex] === undefined) {
        setAnsweredCount(answeredCount + 1);
      }
      return { ...prev, [currentQuestionIndex]: index };
    });
  };

  const handleFinish = () => {
    setFinished(true);
    clearInterval(timerRef.current);
    navigate("/quizDetail", { state: { questions, answers: selectedOptions } });
  };

  const calculateResults = () => {
    let correctCount = 0;
    let incorrectCount = 0;
    let emptyCount = 0;

    questions.forEach((q, i) => {
      if (selectedOptions[i] !== undefined) {
        if (selectedOptions[i] === q.correctAnswer) {
          correctCount++;
        } else {
          incorrectCount++;
        }
      } else {
        emptyCount++;
      }
    });

    return { correctCount, incorrectCount, emptyCount };
  };

  const { correctCount, incorrectCount, emptyCount } = calculateResults();

  return (
    <div className="p-10 bg-[#FBFBFB]">
      {finished || timeOver ? (
        <div className="text-center m-auto mt-20 shadow-lg w-100 h-76 rounded-lg">
          <h2 className="text-2xl text-red-700 font-bold m-7">İmtahan bitdi!</h2>
          <p className="mb-4">Doğru cavablar: <span className="text-green-600">{correctCount}</span></p>
          <p className="mb-4">Səhv cavablar: <span className="text-red-600">{incorrectCount}</span></p>
          <p className="mb-4">Boş cavablar: <span className="text-yellow-400">{emptyCount}</span></p>
          <button
            className="bg-green-500 text-white px-4 py-2 rounded"
            onClick={() => navigate('/quizDetail', { state: { questions, answers: selectedOptions } })}
          >
            Menyuya keç
          </button>
        </div>
      ) : (
        <div>
          <div className="quiz_header flex justify-between items-center mb-[36px]">
            <div className="quiz_header_left flex pl-28 w-1/2">
              <div className="text_test  pl-3 w-[14%]">
                 <h4 className="text-[#2A2431] text-[18px] font-semibold">Test 1</h4>
                 <p className="text-[#888888] text-[14px]">Session 1</p>
              </div>
              <div className="prograsse_bar pl-6 w-[86%]">
                <p className="text-sm font-bold text-[#6A6A6A] mb-1 ml-[50px]">
                {Math.round(progress)}%  </p>
                <div className="relative w-[630px] h-5 rounded-[40px]  bg-[#e5efff]">
                  <div className="absolute top-0 left-0 h-5 rounded-[40px] bg-[#235bb4]"style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            </div>
            <div className="quiz_header_right mr-30 flex items-center gap-12">
              <button className="bg-[#DCDCDC] py-2 px-4 rounded-[20px] text-[#FFFFFF] text-[12px] cursor-pointer">
                All questions
              </button>
              {/* Timer */}
              <div className="flex items-center gap-3">
                <div className=" border border-[#C2C2C240] p-2 rounded-full flex items-center justify-center shadow-md">
                  <FiClock className="text-[20px] text-[#235BB4]" />
                </div>
                <div className="time flex flex-col items-start">
                  <p className="text-[16px] text-[#888888]">{formatTime(time)}</p>
                  <span className="text-[10px] text-[#888888]">Time left</span>
                </div>
              </div>
            </div>
          </div>

          {currentQuestion ? (
            <div className="bg-white w-[84%] mx-auto p-14 rounded-[20px] shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-red-600">Sual {currentQuestionIndex + 1}: </h2>
              <h3 className="text-xl mb-4 text-gray-900">{currentQuestion.question}</h3>
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center w-[80%] border-[#235bb4] p-3 cursor-pointer shadow-md transition-opacity 
                    ${selectedOptions[currentQuestionIndex] !== undefined && selectedOptions[currentQuestionIndex] !== index ? "opacity-50" : "opacity-100"}
                    ${selectedOptions[currentQuestionIndex] === index ? "bg-[#dbe9ff] border-l-13 border-[#235bb4] shadow-lg hover:bg-[#c7dbf9]" : "bg-white border-gray-300 border border-[1px] pl-6 hover:bg-gray-200 hover:shadow-lg"}`}
                    onClick={() => handleOptionSelect(index)}
                  >
                    <label className="text-gray-800 font-medium">{option}</label>
                    <input
                      type="radio"
                      name={`answer-${currentQuestionIndex}`}
                      className="mr-2 w-6 h-6 scale-140 cursor-pointer pointer-events-none"
                      checked={selectedOptions[currentQuestionIndex] === index}
                      readOnly
                      style={{ accentColor: "#235bb4" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center text-xl font-bold">Suallar mövcud deyil!</p>
          )}

          <div className="relative flex justify-center mt-14 gap-10">
            <button
              onClick={() => dispatch(previousQuestion())}
              className={`relative flex items-center pl-16 pr-4 py-2 font-semibold rounded-full shadow-md transition-all cursor-pointer
                ${currentQuestionIndex === 0 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-[#EAEFFC] text-[#2A2431] hover:bg-[#D0DBF1]"}`}
              disabled={currentQuestionIndex === 0}
            >
              <div className={`absolute left-0 w-10 h-10 flex items-center justify-center rounded-full 
                ${currentQuestionIndex === 0 ? "bg-gray-400 " : "bg-[#1F56C3] text-white "}`}>
                <FiArrowLeft size={20} />
              </div>
              <span className="pr-7">Previous</span>
            </button>
              
            <button
              onClick={() => dispatch(nextQuestion())}
              className={`relative flex items-center pr-19 pl-4 py-2 font-semibold rounded-full shadow-md transition-all cursor-pointer
                ${currentQuestionIndex === questions.length - 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-[#EAEFFC] text-[#2A2431] hover:bg-[#D0DBF1]"}`}
              disabled={currentQuestionIndex === questions.length - 1}
            >
              <span className="pl-8">Next</span>
              <div className={`absolute right-0 w-10 h-10 flex items-center justify-center rounded-full
                ${currentQuestionIndex === questions.length - 1 ? "bg-gray-400" : "bg-[#1F56C3] text-white"}`}>
                <FiArrowRight size={20} />
              </div>
            </button>
              
            <button
              onClick={handleFinish}
              className="absolute right-[130px] bg-[#2264D1] text-white px-18 py-2 rounded-full cursor-pointer font-semibold shadow-md transition-all hover:bg-[#003393]"
            >
              Finish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
























// import React, { useEffect, useState, useRef } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { nextQuestion, previousQuestion } from "../redux/quiz";
// import { FiClock, FiArrowLeft, FiArrowRight} from "react-icons/fi";
// import { useNavigate } from "react-router-dom";

// const QuizPage = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { currentQuestionIndex, questions } = useSelector((state) => state.quiz);
//   const currentQuestion = questions[currentQuestionIndex];
//   const [selectedOptions, setSelectedOptions] = useState({});
//   const [time, setTime] = useState(600);
//   const [finished, setFinished] = useState(false);
//   const [timeOver, setTimeOver] = useState(false);
//   const [answeredCount, setAnsweredCount] = useState(0);
//   const timerRef = useRef(null);

//   useEffect(() => {
//     timerRef.current = setInterval(() => {
//       setTime((prevTime) => {
//         if (prevTime > 0) {
//           return prevTime - 1;
//         } else {
//           clearInterval(timerRef.current);
//           setTimeOver(true);
//           setFinished(true);
//           return 0;
//         }
//       });
//     }, 1000);
//     return () => clearInterval(timerRef.current);
//   }, []);

//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${minutes}:${secs < 10 ? "0" + secs : secs} Min`;
//   };

//   const progress = (answeredCount / questions.length) * 100;

//   const handleOptionSelect = (index) => {
//     setSelectedOptions((prev) => {
//       if (prev[currentQuestionIndex] === undefined) {
//         setAnsweredCount(answeredCount + 1);
//       }
//       return { ...prev, [currentQuestionIndex]: index };
//     });
//   };

//   return (
//     <div className="p-10 bg-[#FBFBFB]">
//       {currentQuestion ? (
//         <div className="bg-white w-[84%] mx-auto p-14 rounded-[20px] shadow-lg">
//           <h2 className="text-xl font-bold mb-4 text-red-600">Sual {currentQuestionIndex + 1}: </h2>
//           <h3 className="text-xl mb-4 text-gray-900">{currentQuestion.question}</h3>
//           <div className="space-y-3 mb-6">
//             {currentQuestion.options.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex justify-between items-center w-[80%] border-[#235bb4] p-3 cursor-pointer shadow-md transition-opacity 
//                 ${selectedOptions[currentQuestionIndex] !== undefined && selectedOptions[currentQuestionIndex] !== index ? "opacity-50" : "opacity-100"}
//                 ${selectedOptions[currentQuestionIndex] === index ? "bg-[#dbe9ff] border-l-13 border-[#235bb4] shadow-lg hover:bg-[#c7dbf9]" : "bg-white border-gray-300 border border-[1px] pl-6 hover:bg-gray-200 hover:shadow-lg"}`}
//                 onClick={() => handleOptionSelect(index)}
//               >
//                 <label className="text-gray-800 font-medium">{option}</label>
//                 <input
//                   type="radio"
//                   name={`answer-${currentQuestionIndex}`}
//                   className="mr-2 w-5 h-6 scale-140 cursor-pointer pointer-events-none"
//                   checked={selectedOptions[currentQuestionIndex] === index}
//                   readOnly
//                   style={{ accentColor: "#235bb4" }}
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       ) : (
//         <p className="text-center text-xl font-bold">Suallar mövcud deyil!</p>
//       )}
//     </div>
//   );
// };

// export default QuizPage;















