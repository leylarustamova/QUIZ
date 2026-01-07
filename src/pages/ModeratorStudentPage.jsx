import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";
import { RiGraduationCapFill } from "react-icons/ri";
import { IoMdTime } from "react-icons/io";
import { RiMedalLine } from "react-icons/ri";
import { ImBooks } from "react-icons/im";
import { IoMdExit } from "react-icons/io";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FaChevronLeft } from "react-icons/fa";
import { search } from "../redux/studentSlice";
import { getTotalQuestions } from '../redux/quizSlice';


const ModeratorStudentPage = () => {
  const totalQuestions = useSelector(getTotalQuestions);
  const dispatch = useDispatch();
  const students = useSelector((state) => state.students.students);

  const [searchInput, setSearchInput] = useState("");
  const filteredStudents = useSelector((state) => state.students.filteredStudents);

  const searchUsers = () => {
    dispatch(search(searchInput));
    setSearchInput("");
  };

  return (
    <div className='bg-[#FBFBFB] py-[30px]'>
      <div className="mod-header">
        <div className="mod-header-toppy-[10px] px-[4%] md:px-[40px] flex justify-between items-center">
          <div className="mod-header-top-light">
            <Link to={"/"} className='flex gap-[10px] items-center text-[#235BB4] text-[16px] leading-[16px] font-normal'>
              <FaChevronLeft /> Back to home page
            </Link>
          </div>
          <div className="mod-header-top-right flex gap-[10px] items-center">
            <button className="bg-[#FCC7C1] w-[36px] h-[36px] rounded-[10px] border-[0.5px] border-[#FCC7C1] flex items-center justify-center cursor-pointer text-white text-[25px]">
              <IoIosNotificationsOutline />
            </button>
            <button className="bg-[#C6CCEE] w-[36px] h-[36px] rounded-[10px] border-[0.5px] border-[#C6CCEE] flex items-center justify-center cursor-pointer text-white text-[22px]">
              <IoMdExit />
            </button>
          </div>
        </div>
        <div className="mod-header-down p-5 md:p-10 flex flex-wrap md:flex-nowrap justify-between items-center gap-4">
  <h2 className="text-[24px] md:text-[30px] font-bold">Dashboard</h2>
  <div className="mod-top-search relative w-full md:w-auto">
    <input 
      type="text" 
      value={searchInput} 
      onChange={(e) => setSearchInput(e.target.value)} 
      placeholder="Search" 
      className="w-full md:w-[415px] h-[36px] bg-white rounded-[20px] border border-[#F2F2F2] pl-5 pr-10 font-medium text-[#4c4c4c] shadow-md focus:outline-none"
    />
    <button onClick={searchUsers} className="absolute top-1 right-1 bg-[#C6CCEE] w-[32px] h-[32px] rounded-[10px] flex items-center justify-center cursor-pointer text-white">
      <FaSearch size={18} />
    </button>
  </div>
</div>

      </div>
      
      <div className="mod-total p-10 flex flex-wrap justify-between items-center lg:flex-nowrap md:gap-1 gap-6 lg:gap-1">
        <div className="mod-total-students flex flex-col items-center w-full md:w-[24%] p-[40px] bg-[#FFFFFF] border-[0.5px] border-[#F2F2F2] rounded-[20px] shadow-[2px_2px_5px_rgba(0,0,0,0.2)]">
          <div className="p-[20px] bg-[#E2C0EB] flex justify-center items-center" style={{ clipPath: 'polygon(50% 0%, 90% 20%, 90% 80%, 50% 100%, 10% 80%, 10% 20%)' }}>
            <RiGraduationCapFill className='text-white text-[60px]' />
          </div>
          <p className='mt-[8px] font-medium text-[30px]'>{students.length}</p>
          <span className='text-[16px] mt-[5px] text-[#888888] font-medium'>Total Students</span>
        </div>
        <div className="mod-total-students flex flex-col items-center w-full md:w-[24%] p-[40px] bg-[#FFFFFF] border-[0.5px] border-[#F2F2F2] rounded-[20px] shadow-[2px_2px_5px_rgba(0,0,0,0.2)]">
          <div className="p-[20px] bg-[#BCD3F8] flex justify-center items-center" style={{ clipPath: 'polygon(50% 0%, 90% 20%, 90% 80%, 50% 100%, 10% 80%, 10% 20%)' }}>
            <IoMdTime className='text-white text-[60px]' />
          </div>
          <p className='mt-[8px] font-medium text-[30px]'>144 h</p>
          <span className='text-[16px] mt-[5px] text-[#888888] font-medium'>Total Hours Spend</span>
        </div>
        <div className="mod-total-students flex flex-col items-center w-full md:w-[24%] p-[40px] bg-[#FFFFFF] border-[0.5px] border-[#F2F2F2] rounded-[20px] shadow-[2px_2px_5px_rgba(0,0,0,0.2)]">
          <div className="p-[20px] bg-[#FFE399] flex justify-center items-center" style={{ clipPath: 'polygon(50% 0%, 90% 20%, 90% 80%, 50% 100%, 10% 80%, 10% 20%)' }}>
            <RiMedalLine className='text-white text-[60px]' />
          </div>
          <p className='mt-[8px] font-medium text-[30px]'>{totalQuestions}</p>
          <span className='text-[16px] mt-[5px] text-[#888888] font-medium'>Total Quizes</span>
        </div>
        <div className="mod-total-students flex flex-col items-center w-full md:w-[24%] p-[40px] bg-[#FFFFFF] border-[0.5px] border-[#F2F2F2] rounded-[20px] shadow-[2px_2px_5px_rgba(0,0,0,0.2)]">
          <div className="p-[20px] bg-[#83E3BC] flex justify-center items-center" style={{ clipPath: 'polygon(50% 0%, 90% 20%, 90% 80%, 50% 100%, 10% 80%, 10% 20%)' }}>
            <ImBooks className='text-white text-[60px]' />
          </div>
          <p className='mt-[8px] font-medium text-[30px]'>30</p>
          <span className='text-[16px] mt-[5px] text-[#888888] font-medium'>Total Lessons</span>
        </div>
      </div>
      
      <div className="student-list p-10">
        <div className="student-list-title w-full text-center">
          <h4 className='text-[24px] text-[#235BB4] font-bold'>Student list</h4>
        </div>
        <div className="student-list-users bg-[#fff] p-10 mt-[40px] border-[#F2F2F2] rounded-[20px] shadow-[2px_2px_5px_rgba(0,0,0,0.1)]">
        <ul className="w-full bg-white list-none">
  {/* Başlıq Sırası (yalnız böyük ekranlarda görünəcək) */}
  <li className="hidden sm:flex justify-between h-[60px] border-b border-gray-200 p-4">
    <span className="w-[23%] text-left font-bold">Student name</span>
    <span className="w-[21%] text-center font-bold">Score</span>
    <span className="w-[24%] text-center font-bold">Submitted</span>
    <span className="w-[25%] text-center font-bold">Grade</span>
    <span className="w-[7%] text-center font-bold">Pass/Fall</span>
  </li>

  {/* Məlumat Sırası */}
  {(filteredStudents.length > 0 ? filteredStudents : students).map((student) => (
    <Link to={`/moderatorDetail/${student.id}`} key={student.id} className="block">
      <li className="flex flex-col sm:flex-row items-center sm:justify-between border-b border-gray-200 p-4 gap-3 sm:gap-0">
        {/* Ad və Şəkil */}
        <div className="flex items-center w-full sm:w-[23%]">
          <img 
            src={student.avatar || 'https://st3.depositphotos.com/2546551/18320/v/450/depositphotos_183205206-stock-illustration-male-avatar-profile-picture-silhouette.jpg'} 
            alt={student.name} 
            className="w-[40px] h-[40px] sm:w-[30px] sm:h-[30px] rounded-full mr-3 object-cover" 
          />
          <span className="text-left">{student.name}</span>
        </div>

        {/* Score */}
        <span className="w-full sm:w-[21%] text-left sm:text-center">{student.score}/100</span>

        {/* Submitted */}
        <span className="w-full sm:w-[24%] text-left sm:text-center">{student.submitted}</span>

        {/* Grade */}
        <span className="w-full sm:w-[25%] text-left sm:text-center">{student.grade}</span>

        {/* Pass / Fail Status */}
        <span className={`w-full sm:w-[7%] rounded-[10px] text-[14px] text-center py-[5px] ${student.status === "Pass" ? "text-green-500 font-semibold bg-[#CCFFB5]" : "text-red-500 font-semibold bg-[#F9BBAE]"}`}>
          {student.status}
        </span>
      </li>
    </Link>
  ))}
</ul>



        </div>
      </div>
    </div>
  );
};

export default ModeratorStudentPage;
