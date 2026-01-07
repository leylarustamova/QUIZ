import React from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { IoMdExit } from "react-icons/io";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FaChevronLeft, FaSearch } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";

const StudentPage = () => {
  const location = useLocation();

  if (location.pathname === "/studentPage") {
    return <Navigate to="/studentPage/past-quizzes" replace />;
  }

  return (
    <div className='bg-[#FBFBFB]'>
      <div className="student-header">
        <div className="student-header-top px-[40px] pt-[30px] flex justify-between items-center flex-wrap gap-4">
          <div className="mod-header-top-light">
            <Link to="/" className='flex gap-[10px] items-center text-[#235BB4] text-[16px] leading-[16px] font-normal'>
              <FaChevronLeft />Back to home page
            </Link>
          </div>
          <div className="mod-header-top-right flex gap-[10px] items-center">
            <button className=" bg-[#C6CCEE] w-[36px] h-[36px] rounded-[10px] border-[0.5px] border-[#C6CCEE] flex items-center justify-center cursor-pointer text-white mr-4">
              <FaSearch />
            </button>
            <button className="bg-[#FCC7C1] w-[36px] h-[36px] rounded-[10px] border-[0.5px] border-[#FCC7C1] flex items-center justify-center cursor-pointer text-white text-[25px]">
              <IoIosNotificationsOutline />
            </button>
            <button className="bg-[#C6CCEE] w-[36px] h-[36px] rounded-[10px] border-[0.5px] border-[#C6CCEE] flex items-center justify-center cursor-pointer text-white text-[22px]">
              <IoMdExit />
            </button>
          </div>
        </div>

        <div className="student-header-down p-10 flex justify-between items-center bg-[#fff] w-[96%] m-auto mt-[20px] shadow-[2px_2px_5px_rgba(0,0,0,0.1)] rounded-[20px] flex-wrap gap-4">
          <div className="student-header-down-left">
            <h2 className='text-[30px]'>Hello, <span className='font-bold'>Anna !</span></h2>
            <p className='flex items-center gap-[10px] text-[#9A9A9A] leading-[26px]'>
              <MdOutlineMailOutline />annahowards@gmail.com
            </p>
          </div>
          <div className="student-header-down-right flex items-center gap-[15px] flex-wrap">
            <div className="student-header-down-right-title text-center">
              <h4 className='text-[18px] font-bold text-[#2A2431]'>Anna Howord</h4>
              <p className='text-[#FE4D39] text-[16px] font-medium'>Student</p>
            </div>
            <div className="student-header-down-img w-[76px] h-[76px] rounded-[8px]">
              <img className='w-[100%] h-[100%] rounded-[8px] object-cover' src="/images/studentProfile.jpeg" alt="Profile" />
            </div>
          </div>
        </div>
      </div>

      <div className="student-about p-[40px] flex items-center gap-[100px] flex-wrap">
        {[
          { path: "past-quizzes", label: "Past quizzes results" },
          { path: "accessed-quizzes", label: "Accessed quizzes" },
          { path: "certificates", label: "Certificates" },
        ].map(({ path, label }) => (
          <Link
            key={path}
            to={path}
            className={`flex gap-[10px] items-center text-[18px] font-semibold leading-[16px] ${
              location.pathname.includes(path)
                ? "text-[#235BB4] underline decoration-3 underline-offset-6"
                : "text-[#000]"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="student-content px-[40px]">
        <Outlet />
      </div>
    </div>
  );
};

export default StudentPage;
   