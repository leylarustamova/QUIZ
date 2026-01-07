import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from "react-router-dom"; 


const QuizDetailPage = () => {
  const location = useLocation();
  const { questions, answers } = location.state || { questions: [], answers: {}, time: '00:00' };
  const [currentGroup, setCurrentGroup] = useState(0);
  
  const navigate = useNavigate();

  const questionsPerPage = 3;
  const totalGroups = Math.ceil(questions.length / questionsPerPage);

  const handleNextGroup = () => {
    if (currentGroup < totalGroups - 1) {
      setCurrentGroup(currentGroup + 1);
    }
  };
  
  const handlePrevGroup = () => {
    if (currentGroup > 0) {
      setCurrentGroup(currentGroup - 1);
    }
  };
  

  const displayedQuestions = questions.slice(
    currentGroup * questionsPerPage,
    (currentGroup + 1) * questionsPerPage
  );


  return (
    <div className="p-10 bg-[#FBFBFB]">
      {displayedQuestions.map((question, qIndex) => (
        <div key={qIndex} className="mb-8 bg-white w-[80%] mx-auto p-14 rounded-[20px] shadow-lg">
          <h3 className="text-lg font-semibold mb-3 text-red-600">Sual: {qIndex + 1 + currentGroup * questionsPerPage}</h3>
          <h3 className="text-lg font-semibold mb-3">{question.question}</h3>
          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => {
              const isCorrect = index === question.correctAnswer;
              const isSelected = answers[qIndex + currentGroup * questionsPerPage] === index;
              const optionColor = isCorrect
                ? 'bg-green-100 border-green-500'
                : isSelected
                ? 'bg-red-100 border-red-500'
                : 'bg-white border-gray-300';

              return (
                <div
                  key={index}
                  className={`flex justify-between items-center w-[80%] border-[#235bb4] rounded-[5px]  p-3 shadow-md ${optionColor} ${isSelected || isCorrect ? '' : ''}`}
                >
                  <label className="text-gray-800 font-bold">{option}</label>
                  <input
                    type="radio"
                    name={`answer-${qIndex + currentGroup * questionsPerPage}`}
                    className="mr-2 w-5 h-6 scale-140 bg-white cursor-pointer pointer-events-none"
                    checked={isSelected}
                    readOnly
                    style={{accentColor: isSelected ? (isCorrect ? "#00fc58" : "#ff0000"): "" }} 
                  />
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div className="relative flex justify-center mt-14 gap-10">    
        <button
          onClick={handlePrevGroup}
          className={`relative flex items-center pl-16 pr-4 py-2 font-semibold rounded-full shadow-md transition-all
            ${currentGroup === 0 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-[#EAEFFC] text-[#2A2431] hover:bg-[#D0DBF1]"}`}
          disabled={currentGroup === 0}
        >
          <div className={`absolute left-0 w-10 h-10 flex items-center justify-center rounded-full
            ${currentGroup === 0 ? "bg-gray-400" : "bg-[#1F56C3] text-white"}`}>
            <FiArrowLeft size={20} />
          </div>
          <span className="pr-7">Previous</span>
        </button>
          
        <button
          onClick={handleNextGroup}
          className={`relative flex items-center pr-19 pl-4 py-2 font-semibold rounded-full shadow-md transition-all
            ${currentGroup === totalGroups - 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-[#EAEFFC] text-[#2A2431] hover:bg-[#D0DBF1]"}`}
          disabled={currentGroup === totalGroups - 1}
        >
          <span className="pl-8">Next</span>
          <div className={`absolute right-0 w-10 h-10 flex items-center justify-center rounded-full
            ${currentGroup === totalGroups - 1 ? "bg-gray-400" : "bg-[#1F56C3] text-white"}`}>
            <FiArrowRight size={20} />
          </div>
        </button>
      </div>

      <div className="flex justify-center mt-4">
        <button
          className="m-auto bg-[#2264D1] text-white px-14 py-2 rounded-full cursor-pointer font-semibold shadow-md transition-all hover:bg-[#003393]"
          onClick={() => navigate('/')}
        >
          Menyuya keç
        </button>
      </div>
    </div>
  );
};

export default QuizDetailPage;

























// import React, { useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
// import { useSelector, useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { previousQuestion, nextQuestion } from "../redux/quiz"; 


// const QuizDetailPage = () => {
//   const location = useLocation();
//   const { questions, answers, time } = location.state || { questions: [], answers: {}, time: '00:00' };
//   const [currentGroup, setCurrentGroup] = useState(0);

//   const dispatch = useDispatch();
//   const { currentQuestionIndex } = useSelector((state) => state.quiz)
  
//   const navigate = useNavigate();

//   const questionsPerPage = 3;
//   const totalGroups = Math.ceil(questions.length / questionsPerPage);

//   // const handleNext = () => {
//   //   if (currentGroup < totalGroups - 1) {
//   //     setCurrentGroup(currentGroup + 1);
//   //   }
//   // };

//   // const handlePrev = () => {
//   //   if (currentGroup > 0) {
//   //     setCurrentGroup(currentGroup - 1);
//   //   }
//   // };

//   const handleNextGroup = () => {
//     if (currentGroup < totalGroups - 1) {
//       setCurrentGroup(currentGroup + 1);
//     }
//   };
  
//   const handlePrevGroup = () => {
//     if (currentGroup > 0) {
//       setCurrentGroup(currentGroup - 1);
//     }
//   };
  

//   const displayedQuestions = questions.slice(
//     currentGroup * questionsPerPage,
//     (currentGroup + 1) * questionsPerPage
//   );

//   const progressPercentage = ((currentGroup + 1) / totalGroups) * 100;

//   return (
//     <div className="p-10 bg-[#FBFBFB]">
//       {displayedQuestions.map((question, qIndex) => (
//         <div key={qIndex} className="mb-8 bg-white w-[80%] mx-auto p-14 rounded-[20px] shadow-lg">
//           <h3 className="text-lg font-semibold mb-3 text-red-600">Sual: {qIndex + 1 + currentGroup * questionsPerPage}</h3>
//           <h3 className="text-lg font-semibold mb-3">{question.question}</h3>
//           <div className="space-y-3 mb-6">
//             {question.options.map((option, index) => {
//               const isCorrect = index === question.correctAnswer;
//               const isSelected = answers[qIndex + currentGroup * questionsPerPage] === index;
//               const optionColor = isCorrect
//                 ? 'bg-green-100 border-green-500'
//                 : isSelected
//                 ? 'bg-red-100 border-red-500'
//                 : 'bg-white border-gray-300';

//               return (
//                 <div
//                   key={index}
//                   className={`flex justify-between items-center w-[80%] border-[#235bb4] rounded-[5px] cursor-pointer p-3 shadow-md ${optionColor} ${isSelected || isCorrect ? '' : 'hover:bg-gray-100'}`}
//                 >
//                   <label className="text-gray-800 font-bold">{option}</label>
//                   <input
//                     type="radio"
//                     name={`answer-${qIndex + currentGroup * questionsPerPage}`}
//                     className="mr-2 w-5 h-6 scale-140 bg-white cursor-pointer pointer-events-none"
//                     checked={isSelected}
//                     readOnly
//                     style={{accentColor: isSelected ? (isCorrect ? "#00fc58" : "#ff0000"): "" }} 
//                   />
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       ))}

//       {/* <div className="flex justify-center gap-4 mt-6">
//         <button
//           onClick={handlePrev}
//           className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50 flex items-center cursor-pointer"
//           disabled={currentGroup === 0}
//         >
//           <FiArrowLeft className="mr-2" /> Geri
//         </button>

//         <button
//           onClick={handleNext}
//           className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50 flex items-center cursor-pointer"
//           disabled={currentGroup === totalGroups - 1}
//         >
//           İrəli <FiArrowRight className="ml-2" />
//         </button>
//       </div> */}
//         <div className="relative flex justify-center mt-14 gap-10">
//           <button
//             onClick={handlePrevGroup}
//             className="relative flex items-center pl-16 pr-4 py-2 bg-[#EAEFFC] text-[#2A2431] font-semibold rounded-full shadow-md hover:bg-[#D0DBF1] transition-all"
//             disabled={currentGroup === 0}
//           >
//             <div className="absolute left-0 w-10 h-10 flex items-center justify-center bg-[#1F56C3] text-white rounded-full">
//               <FiArrowLeft size={20} />
//             </div>
//             <span className="pr-7">Previous</span>
//           </button>

//           <button
//             onClick={handleNextGroup}
//             className="relative flex items-center pr-19 pl-4 py-2 bg-[#EAEFFC] text-[#2A2431] font-semibold rounded-full shadow-md hover:bg-[#D0DBF1] transition-all"
//             disabled={currentGroup === totalGroups - 1}
//           >
//             <span className="pl-8">Next</span>
//             <div className="absolute right-0 w-10 h-10 flex items-center justify-center bg-[#1F56C3] text-white rounded-full">
//               <FiArrowRight size={20} />
//             </div>
//           </button>

//           {/* <button 
//             onClick={handleFinish}
//             className="absolute right-[130px] bg-[#2264D1] text-white px-18 py-2 rounded-full font-semibold shadow-md hover:bg-[#003393] transition-all"
//           >
//             Finish
//           </button> */}
//         </div>
//       <div className="flex justify-center mt-4">
//         {/* <button
//           className="mt-4 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
//           onClick={() => window.location.href = '/'}
//         >
//           Menyuya keç
//         </button> */}
//         <button
//           className="mt-4 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
//           onClick={() => navigate('/')}
//         >
//           Menyuya keç
//         </button>
//       </div>
//     </div>
//   );
// };

// export default QuizDetailPage;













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


