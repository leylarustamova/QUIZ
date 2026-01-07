import { useParams } from "react-router-dom";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FaSearch, FaChevronLeft } from "react-icons/fa";
import { MdOutlinePhoneInTalk, MdOutlineMailOutline } from "react-icons/md";
import { LuMessageCircleMore } from "react-icons/lu";
import { IoIosNotificationsOutline, IoMdExit } from "react-icons/io";
import { Link } from "react-router-dom";
import { getFilteredQuizzes } from "../redux/quizSlice";

const ModeratorStudentDetailPage = () => {
  const { id } = useParams();
  const quizzes = useSelector((state) => state.quizzes.quizzes[id]) || [];
  const [filterType, setFilterType] = useState("all");
  const [dayText, setDayText] = useState("");
  const filteredQuizzes = useSelector((state) =>
    getFilteredQuizzes(state, filterType, id)
  );

  const student = useSelector((state) =>
    state.students.students.find((s) => s.id === Number(id))
  );

  if (!student) {
    return <p>Bu ID ilə tələbə tapılmadı.</p>;
  }

  const days = (text) => {
    const dayMap = {
      last7days: "7 Gün ",
      last15days: "15 Gün ",
      lastMonth: "1 Ay ",
    };
    setDayText(dayMap[text] || "");
  };

  return (
    <div className="bg-[#FBFBFB] px-4 sm:px-10">
      <div className="mod-header">
        <div className="mod-header-top pt-6 sm:pt-[30px] flex justify-between items-center">
          <Link
            to={"/moderator"}
            className="flex gap-2 items-center text-[#235BB4] text-sm sm:text-[16px] cursor-pointer"
          >
            <FaChevronLeft />
            Back to home page
          </Link>
          <div className="flex gap-2 sm:gap-[10px] items-center">
            <button className="bg-[#FCC7C1] w-9 sm:w-[36px] h-9 sm:h-[36px] rounded-md border border-[#FCC7C1] flex items-center justify-center text-white text-lg sm:text-[25px] cursor-pointer">
              <IoIosNotificationsOutline />
            </button>
            <button className="bg-[#C6CCEE] w-9 sm:w-[36px] h-9 sm:h-[36px] rounded-md border border-[#C6CCEE] flex items-center justify-center text-white text-lg sm:text-[22px] cursor-pointer">
              <IoMdExit />
            </button>
          </div>
        </div>
        <div className="mod-header-down pt-6 sm:pt-10 flex flex-col sm:flex-row  justify-between items-center">
          <h2 className="text-2xl sm:text-[30px] font-bold">Dashboard</h2>
          <div className="relative w-full sm:w-auto mt-4 sm:mt-0">
            <input
              type="text"
              placeholder="Search"
              className="w-full sm:w-[415px] h-9 sm:h-[36px] bg-white rounded-full border border-[#F2F2F2] pl-5 pr-10 text-gray-700 shadow-sm focus:outline-none"
            />
            <button className="absolute top-0 right-0 bg-[#C6CCEE] w-9 sm:w-[36px] h-9 sm:h-[36px] rounded-md border border-[#C6CCEE] flex items-center justify-center text-white cursor-pointer">
              <FaSearch />
            </button>
          </div>
        </div>
      </div>
      <div className="mod-details-user p-6 mt-6 sm:mt-[30px] flex flex-col sm:flex-row justify-between items-center bg-white border border-[#F2F2F2] rounded-xl shadow-sm">
        <div className="flex items-center gap-4 sm:gap-[20px]">
          <img
            src={student.avatar || 'https://st3.depositphotos.com/2546551/18320/v/450/depositphotos_183205206-stock-illustration-male-avatar-profile-picture-silhouette.jpg'}
            className="w-20 sm:w-[148px] h-20 sm:h-[148px] rounded-full border border-[#235BB4] object-cover"
          />
          <div>
            <h4 className="text-xl sm:text-[30px] font-semibold">
              {student.name}
            </h4>
            <p className="flex items-center gap-2 text-gray-500 text-sm sm:text-[16px]">
              <MdOutlineMailOutline />
              {student.email}
            </p>
          </div>
        </div>
        <div className="flex gap-4 sm:gap-[20px] mt-4 sm:mt-0">
          <button className="w-12 sm:w-[60px] h-12 sm:h-[60px] flex items-center justify-center bg-[#BDCEE9] text-[#235BB4] text-xl sm:text-[30px] rounded-lg cursor-pointer">
            <MdOutlinePhoneInTalk />
          </button>
          <button className="w-12 sm:w-[60px] h-12 sm:h-[60px] flex items-center justify-center bg-[#BDCEE9] text-[#235BB4] text-xl sm:text-[30px] rounded-lg cursor-pointer">
            <LuMessageCircleMore />
          </button>
        </div>
      </div>
      <div className="quiz-results mt-6 sm:mt-[40px]">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <h5 className="text-lg sm:text-[20px] font-semibold">Quiz results</h5>
          <div className="flex flex-wrap gap-2 sm:gap-[20px] mt-4 sm:mt-0">
            <select
              className="border p-2 cursor-pointer"
              onChange={(e) => setFilterType(e.target.value)}
              value={filterType}
            >
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="upcoming">Upcoming</option>
            </select>
            <button
              onClick={() => {
                days("last7days");
                setFilterType("last7days");
              }}
              className="bg-[#A5BBDF] px-4 py-2 rounded-full cursor-pointer"
            >
              7 days
            </button>
            <button
              onClick={() => {
                days("last15days");
                setFilterType("last15days");
              }}
              className="bg-[#A5BBDF] px-4 py-2 rounded-full cursor-pointer"
            >
              15 days
            </button>
            <button
              onClick={() => {
                days("lastMonth");
                setFilterType("lastMonth");
              }}
              className="bg-[#A5BBDF] px-4 py-2 rounded-full cursor-pointer"
            >
              1 month
            </button>
            <button
              onClick={() => setFilterType("all")}
              className="bg-[#235BB4] text-white px-6 py-2 rounded-full cursor-pointer"
            >
              All
            </button>
          </div>
        </div>
        <ul className="quiz-results-down flex flex-col gap-2 sm:gap-3 mt-6">
  {filteredQuizzes.length === 0 ? (
    <li className="text-center mt-10 font-semibold text-sm sm:text-base">
      {filteredQuizzes.length === 0 && !Object.keys(quizzes).length
        ? "Sizin imtahanda iştirak etmək icazəniz yoxdur."
        : dayText + " ərzində heç bir imtahada iştirak etməyib."}
    </li>
  ) : (
    filteredQuizzes.map((quiz, index) => (
      <li
        key={index}
        className="flex flex-col sm:flex-row gap-y-2  justify-between items-center p-4 bg-white border border-gray-200 rounded-2xl shadow-md"
      >
        {/* Sol tərəf */}
        <div className="flex items-center  gap-2 sm:gap-3 w-full sm:w-1/3">
          <img
            src={
              quiz.image ||
              "https://st3.depositphotos.com/2546551/18320/v/450/depositphotos_183205206-stock-illustration-male-avatar-profile-picture-silhouette.jpg"
            }
            alt={quiz.subject}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-sm sm:text-base">{quiz.subject}</span>
            <span className="text-xs text-gray-500 sm:text-sm">Today, 10:40 AM</span>
          </div>
        </div>

        {/* Ortada qiymət */}
        <div className="flex flex-col text-center w-full sm:w-1/3 mt-2 sm:mt-0">
          <span className="font-semibold text-sm sm:text-base">{quiz.score}</span>
          <span className="text-xs text-gray-500 sm:text-sm">Final Grade</span>
        </div>
     
        <div className="max-w-[10%] md:mr-10 sm:mr-15 ">
        <span
          className={` sm:w-1/4 text-center px-4 py-1 rounded-xl text-sm sm:text-base font-semibold mt-2 sm:mt-0 ${
            quiz.status === "Completed"
              ? "bg-[#F8DDFF]"
              : "bg-[#FDFF99] text-[#FFD600]"
          }`}
        >
          {quiz.status}
        </span>
        </div>
   
      </li>
    ))
  )}
</ul>

      </div>
    </div>
  );
};

export default ModeratorStudentDetailPage;
