import React from 'react'
import { FaRegClock } from "react-icons/fa";
import { RiMedalLine } from "react-icons/ri";
import { PiGraduationCapBold } from "react-icons/pi";

const Result = () => {
  return (
    <div className="p-4">
      {/* Üst nəticə qutusu */}
      <div className="student-result-top p-8 flex flex-wrap justify-between md:justify-around items-center bg-white m-auto mt-5 shadow-md rounded-2xl gap-5">
        <div className="result-top-time flex flex-col items-center">
          <FaRegClock className='text-4xl md:text-5xl text-blue-600' />
          <h4 className='text-xl md:text-2xl font-semibold mt-2'>14 h</h4>
          <p className='text-sm md:text-base text-gray-500'>Hours Spend</p>
        </div>
        <div className="result-top-medal flex flex-col items-center">
          <RiMedalLine className='text-4xl md:text-5xl text-blue-600' />
          <h4 className='text-xl md:text-2xl font-semibold mt-2'>96/100</h4>
          <p className='text-sm md:text-base text-gray-500'>Average test result</p>
        </div>
        <div className="result-top-cap flex flex-col items-center">
          <PiGraduationCapBold className='text-4xl md:text-5xl text-blue-600'/>
          <h4 className='text-xl md:text-2xl font-semibold mt-2'>12</h4>
          <p className='text-sm md:text-base text-gray-500'>Quizez completed</p>
        </div>
      </div>

      {/* Keçmiş nəticələr */}
      <h2 className='py-8 text-xl md:text-2xl font-semibold'>Past Quiz Results</h2>

      <ul className="quiz-results-down flex flex-col gap-5">
        <li className="flex flex-wrap justify-between items-center p-5 bg-white border border-gray-200 rounded-2xl shadow-md">
          <div className="flex items-center gap-4 w-full md:w-1/3">
            <img
              src='https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/ISO_C%2B%2B_Logo.svg/683px-ISO_C%2B%2B_Logo.svg.png'
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="avatar flex flex-col">
              <span className="font-semibold text-lg">C++ test</span>
              <span className='text-xs text-gray-500'>Today, 10:40 AM</span>
            </div>
          </div>
          <div className="avatar flex flex-col w-full md:w-1/3 text-right">
            <span className='font-semibold'>60/100</span>
            <span className='text-xs text-gray-500'>Final Grade</span>
          </div>
          <span className="w-full md:w-auto font-semibold text-center px-5 py-2 rounded-lg text-sm bg-pink-200">Completed</span>
        </li>

        <li className="flex flex-wrap justify-between items-center p-5 bg-white border border-gray-200 rounded-2xl shadow-md">
          <div className="flex items-center gap-4 w-full md:w-1/3">
            <img
              src='https://cdn-icons-png.flaticon.com/512/1205/1205526.png'
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="avatar flex flex-col">
              <span className="font-semibold text-lg">Typography tester</span>
              <span className='text-xs text-gray-500'>Today, 10:40 AM</span>
            </div>
          </div>
          <div className="avatar flex flex-col w-full md:w-1/3 text-right">
            <span className='font-semibold'>-/100</span>
            <span className='text-xs text-gray-500'>Final Grade</span>
          </div>
          <span className="w-full md:w-auto font-semibold text-center px-5 py-2 rounded-lg text-sm text-yellow-600 bg-yellow-200">Completed</span>
        </li>

        <li className="flex flex-wrap justify-between items-center p-5 bg-white border border-gray-200 rounded-2xl shadow-md">
          <div className="flex items-center gap-4 w-full md:w-1/3">
            <img
              src='https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/1200px-Unofficial_JavaScript_logo_2.svg.png'
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="avatar flex flex-col">
              <span className="font-semibold text-lg">JavaScript test</span>
              <span className='text-xs text-gray-500'>Today, 10:40 AM</span>
            </div>
          </div>
          <div className="avatar flex flex-col w-full md:w-1/3 text-right">
            <span className='font-semibold'>72/100</span>
            <span className='text-xs text-gray-500'>Final Grade</span>
          </div>
          <span className="w-full md:w-auto font-semibold text-center px-5 py-2 rounded-lg text-sm bg-pink-200">Completed</span>
        </li>

        <li className="flex flex-wrap justify-between items-center p-5 bg-white border border-gray-200 rounded-2xl shadow-md">
          <div className="flex items-center gap-4 w-full md:w-1/3">
            <img
              src='https://i0.wp.com/junilearning.com/wp-content/uploads/2020/06/python-programming-language.webp?fit=800%2C800&ssl=1'
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="avatar flex flex-col">
              <span className="font-semibold text-lg">Python test</span>
              <span className='text-xs text-gray-500'>Today, 10:40 AM</span>
            </div>
          </div>
          <div className="avatar flex flex-col w-full md:w-1/3 text-right">
            <span className='font-semibold'>-/100</span>
            <span className='text-xs text-gray-500'>Final Grade</span>
          </div>
          <span className="w-full md:w-auto font-semibold text-center px-5 py-2 rounded-lg text-sm text-yellow-600 bg-yellow-200">Upcoming</span>
        </li>
      </ul>
    </div>
  )
}

export default Result;
