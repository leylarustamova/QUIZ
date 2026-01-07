import React from 'react';
import { FaAngleRight } from "react-icons/fa6";

const Certificate = () => {
  return (
    <div className="flex flex-wrap gap-5 md:flex-nowrap justify-between items-start mt-[40px] w-[95%] mx-auto">
      {/* Sol Sertifikat */}
      <div 
        className="certificate-left h-[300px] md:h-[600px] bg-cover bg-center w-full md:w-[49%] mb-4 md:mb-0"
        style={{ 
          backgroundImage: "url('/images/certificate1.jpg')", 
          backgroundSize: 'contain', 
          backgroundRepeat: 'no-repeat', 
          backgroundPosition: 'center' 
        }}
      >
        <div className="black-certificate h-full w-full relative" style={{ backgroundColor: "rgba(0, 0, 0, 0.38)" }}>
          <h5 className='text-[12px] px-[15px] py-[10px] bg-[#fff] absolute top-[20px] left-[20px] font-medium rounded-[6px]'>
            Java Script
          </h5>
          <div className="text-certificate text-[#fff] absolute bottom-[30px] left-[20px] w-[85%] md:w-[45%]">
            <h6 className='text-[20px] md:text-[30px] font-bold'>Fuegos</h6>
            <p className='text-[14px] md:text-[16px]'>
              Lorem Ipsum is simply dummy text of the printing and simply dummy
            </p>
          </div>
          <button className='rounded-[30px] bg-[#fff] py-[10px] px-[20px] md:px-[30px] border absolute bottom-[30px] right-[20px] cursor-pointer'>
            <FaAngleRight />
          </button>
        </div>
      </div>

      {/* Sağ Sertifikat */}
      <div 
        className="certificate-right h-[300px] md:h-[600px] bg-cover bg-center w-full md:w-[49%]"
        style={{ 
          backgroundImage: "url('/images/certificate2.jpg')", 
          backgroundSize: 'contain', 
          backgroundRepeat: 'no-repeat', 
          backgroundPosition: 'center' 
        }}
      >
        <div className="black-certificate h-full w-full relative" style={{ backgroundColor: "rgba(0, 0, 0, 0.38)" }}>
          <h5 className='text-[12px] px-[15px] py-[10px] bg-[#fff] absolute top-[20px] left-[20px] font-medium rounded-[6px]'>
            Python
          </h5>
          <div className="text-certificate text-[#fff] absolute bottom-[30px] left-[20px] w-[85%] md:w-[45%]">
            <h6 className='text-[20px] md:text-[30px] font-bold'>Fuegos</h6>
            <p className='text-[14px] md:text-[16px]'>
              Lorem Ipsum is simply dummy text of the printing and simply dummy
            </p>
          </div>
          <button className='rounded-[30px] bg-[#fff] py-[10px] px-[20px] md:px-[30px] border absolute bottom-[30px] right-[20px] cursor-pointer'>
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Certificate;
