
import React, { useState } from "react";
import "./layout.scss";
import { Link } from "react-router-dom";
import { FaPhoneVolume, FaInstagram, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";

const Header = () => {
  const [menuActive, setMenuActive] = useState(false);

  const handleMenuClick = () => {
    setMenuActive(true); // Menyu açılması
  };

  const handleCloseMenu = () => {
    setMenuActive(false); // Menyu bağlanması
  };

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900">
      <div className="px-4 py-6 flex items-center justify-between icons">
        <span className="text-sm text-[#fff] dark:text-gray-300 sm:text-center">
          28 May, Ş.Əzizbəyov küçəsi 185a
        </span>
        <div className="flex items-center gap-1 sm:justify-center md:mt-0 space-x-5 rtl:space-x-reverse icon">
          <Link to={""}>
            <FaInstagram />
          </Link>
          <Link to={""}>
            <FaFacebookF />
          </Link>
          <Link to={""}>
            <FaLinkedinIn />
          </Link>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between mx-auto p-4 box">
        <div className="left">
          <Link to={"/"}>
            <img src="/images/logo.png" className="h-8" alt="logo" />
          </Link>
        </div>

        <div className="right">
          <a className="a" href="tel:+994508006353">
            <FaPhoneVolume />
          </a>

          {/* Açma Düyməsi */}
          {!menuActive ? (
            <button className="open" onClick={handleMenuClick}>
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                <path
                  stroke="#2A2431"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                />
              </svg>
            </button>
          ) : (
            <button className="close" onClick={handleCloseMenu}>
              <IoCloseSharp />
            </button>
          )}

          {/* Overlay */}
          <div className={menuActive ? "overlay active" : "overlay"} onClick={handleCloseMenu}></div>

          {/* Menyu (Soldan sürüşən və tam ekran) */}
          <ul className={menuActive ? "menu open" : "menu"}>
            <li>
              <Link to="moderator">Moderator</Link>
            </li>
            <li>
              <Link to="/quiz">Imtahan</Link>
            </li>
            <li>
              <Link to="/studentPage">Profil</Link>
            </li>
            <li>
              <Link to="#">Faq</Link>
            </li>
            <li>
              <Link to="#">Əlaqə</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;


 

