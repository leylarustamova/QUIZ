import React from 'react'
import "./layout.scss"
import { Link } from 'react-router-dom'
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
const Footer = () => {
  return (
    <div>
      

<footer className="bg-white dark:bg-gray-900">
    <div className="mx-auto w-full max-w-screen-2x px-8 boxes">
       <div className="grid grid-cols-1 gap-8 px-4 py-6 lg:py-8 md:grid-cols-4 box">
       <div className='one flex justify-center items-center'>
 <Link to={"/"} className='w-[50%]'> <img className='w-full'  src="/images/logo.png" alt="Logo" /></Link>
</div>
 
        <div className='two'>
            <p>Compar Academy tədrisini etdiyi sahələr üzrə peşəkarlaşmış insanları birləşdirən,onlara təhsil və karyera yollarında dəstək olmağı hədəfləyən tədris mərkəzidir.</p>
            <p>28 May, Ş.Əzizbəyov küçəsi 185a</p>
            <span>(+994) 50 800 63 53</span>
            
        </div>
        <div className='three'>
            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Compar Academy</h2>
            <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Haqqımızda</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Tədbirlər</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Faq</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Məzunlarımız</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Əlaqə</Link>
                </li>
            </ul>
        </div> 
        <div className='four'>
            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Kurslarımız</h2>
            <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Veb dizayn</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Python</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Java</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">Qrafik dizayn</Link>
                </li>
                <li className="mb-2">
                    <Link to={''} className="hover:underline">C#</Link>
                </li>
                
            </ul>
        </div>
      </div>
   
    </div> 
    <hr /> 
    <div className="px-4 py-6 bg-gray-100 dark:bg-gray-700 md:flex md:items-center md:justify-between icons">
        <span className="text-sm text-gray-500 dark:text-gray-300 sm:text-center">© 2025 Compar Academy.Bütün hüquqlar qorunur</span>
        <div className="flex mt-4 sm:justify-center md:mt-0 space-x-5 rtl:space-x-reverse icon">
            <Link to={''}>
              <FaInstagram />
            </Link>
            <Link to={''}>
                <FaFacebookF />
            </Link>
           
            <Link to={''}>
              <FaLinkedinIn />

            </Link>
             
        </div>
      </div>
</footer>

    </div>
  )
}

export default Footer