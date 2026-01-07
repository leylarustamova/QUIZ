import React from 'react'
import './register.scss'
import { Link } from 'react-router-dom'
const Register = () => {
  return (
    <>
       <div className="big">
                <div className="big-box container">
                    <div className="left-box">
                        <img src="/images/register.png" alt="" />

                    </div>
                    <div className="right-box">
                        <div className="right">
                            <h2>Create an account</h2>
                            <div className="icons">
                                <a href="">
                                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g filter="url(#filter0_d_1639_539)">
                                            <circle cx="22" cy="22" r="20" fill="white" />
                                            <circle cx="22" cy="22" r="19.5" stroke="#E4E4E4" />
                                        </g>
                                        <path d="M23.8327 23.3752H26.1243L27.041 19.7085H23.8327V17.8752C23.8327 16.931 23.8327 16.0418 25.666 16.0418H27.041V12.9618C26.7422 12.9224 25.6138 12.8335 24.4221 12.8335C21.9333 12.8335 20.166 14.3524 20.166 17.1418V19.7085H17.416V23.3752H20.166V31.1668H23.8327V23.3752Z" fill="#595959" />
                                        <defs>
                                            <filter id="filter0_d_1639_539" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                <feOffset dx="2" dy="2" />
                                                <feGaussianBlur stdDeviation="2" />
                                                <feComposite in2="hardAlpha" operator="out" />
                                                <feColorMatrix type="matrix" values="0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0.25 0" />
                                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1639_539" />
                                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1639_539" result="shape" />
                                            </filter>
                                        </defs>
                                    </svg>
                                </a>
                                <a href="">
                                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g filter="url(#filter0_d_1639_543)">
                                            <circle cx="22" cy="22" r="20" fill="white" />
                                            <circle cx="22" cy="22" r="19.5" stroke="#E4E4E4" />
                                        </g>
                                        <path d="M17.362 15.5833C17.3617 16.0695 17.1683 16.5357 16.8244 16.8794C16.4804 17.223 16.014 17.4159 15.5277 17.4157C15.0415 17.4154 14.5753 17.2221 14.2316 16.8781C13.888 16.5341 13.6951 16.0677 13.6953 15.5814C13.6956 15.0952 13.8889 14.629 14.2329 14.2853C14.5769 13.9417 15.0433 13.7488 15.5296 13.749C16.0158 13.7493 16.482 13.9427 16.8257 14.2866C17.1693 14.6306 17.3622 15.097 17.362 15.5833ZM17.417 18.7733H13.7503V30.2499H17.417V18.7733ZM23.2103 18.7733H19.562V30.2499H23.1736V24.2274C23.1736 20.8724 27.5461 20.5608 27.5461 24.2274V30.2499H31.167V22.9808C31.167 17.3249 24.6953 17.5358 23.1736 20.3133L23.2103 18.7733Z" fill="#595959" />
                                        <defs>
                                            <filter id="filter0_d_1639_543" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                <feOffset dx="2" dy="2" />
                                                <feGaussianBlur stdDeviation="2" />
                                                <feComposite in2="hardAlpha" operator="out" />
                                                <feColorMatrix type="matrix" values="0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0.25 0" />
                                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1639_543" />
                                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1639_543" result="shape" />
                                            </filter>
                                        </defs>
                                    </svg>
                                </a>
                                <a href="">
                                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g filter="url(#filter0_d_1639_547)">
                                            <circle cx="22" cy="22" r="20" fill="white" />
                                            <circle cx="22" cy="22" r="19.5" stroke="#E4E4E4" />
                                        </g>
                                        <path d="M13.8093 17.8843C14.5723 16.3659 15.7424 15.0895 17.1889 14.1976C18.6354 13.3056 20.3013 12.8334 22.0007 12.8335C24.4711 12.8335 26.5464 13.7419 28.1332 15.2214L25.5051 17.8504C24.5545 16.942 23.3463 16.4791 22.0007 16.4791C19.6127 16.4791 17.5915 18.0924 16.8719 20.2585C16.6886 20.8085 16.5841 21.3952 16.5841 22.0002C16.5841 22.6052 16.6886 23.1918 16.8719 23.7418C17.5924 25.9088 19.6127 27.5212 22.0007 27.5212C23.2336 27.5212 24.2832 27.1958 25.1045 26.6458C25.5806 26.3323 25.9883 25.9255 26.3028 25.45C26.6172 24.9745 26.832 24.4402 26.9342 23.8793H22.0007V20.3337H30.6338C30.742 20.9332 30.8006 21.5583 30.8006 22.2082C30.8006 25.0004 29.8015 27.3507 28.0671 28.9457C26.551 30.3464 24.4757 31.1668 22.0007 31.1668C20.7967 31.1673 19.6045 30.9305 18.4921 30.47C17.3798 30.0095 16.3691 29.3343 15.5178 28.483C14.6665 27.6318 13.9913 26.621 13.5308 25.5087C13.0703 24.3963 12.8335 23.2041 12.834 22.0002C12.834 20.5207 13.1878 19.1218 13.8093 17.8843Z" fill="#595959" />
                                        <defs>
                                            <filter id="filter0_d_1639_547" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                <feOffset dx="2" dy="2" />
                                                <feGaussianBlur stdDeviation="2" />
                                                <feComposite in2="hardAlpha" operator="out" />
                                                <feColorMatrix type="matrix" values="0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0.25 0" />
                                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1639_547" />
                                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1639_547" result="shape" />
                                            </filter>
                                        </defs>
                                    </svg>

                                </a>
                                <a href="">
                                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g filter="url(#filter0_d_1639_551)">
                                            <circle cx="22" cy="22" r="20" fill="white" />
                                            <circle cx="22" cy="22" r="19.5" stroke="#E4E4E4" />
                                        </g>
                                        <path d="M21.6999 17.6203C20.8969 17.6203 19.6539 16.7073 18.3449 16.7403C16.6179 16.7623 15.0339 17.7413 14.1429 19.2923C12.3499 22.4053 13.6809 27.0033 15.4299 29.5333C16.2879 30.7653 17.2999 32.1513 18.6419 32.1073C19.9289 32.0523 20.4129 31.2713 21.9749 31.2713C23.5259 31.2713 23.9659 32.1073 25.3299 32.0743C26.7159 32.0523 27.5959 30.8203 28.4429 29.5773C29.4219 28.1473 29.8289 26.7613 29.8509 26.6843C29.8179 26.6733 27.1559 25.6503 27.1229 22.5703C27.1009 19.9963 29.2239 18.7643 29.3229 18.7093C28.1129 16.9383 26.2539 16.7403 25.6049 16.6963C23.9109 16.5643 22.4919 17.6203 21.6999 17.6203ZM24.5599 15.0243C25.2749 14.1663 25.7479 12.9673 25.6159 11.7793C24.5929 11.8233 23.3609 12.4613 22.6239 13.3193C21.9639 14.0783 21.3919 15.2993 21.5459 16.4653C22.6789 16.5533 23.8449 15.8823 24.5599 15.0243Z" fill="#595959" />
                                        <defs>
                                            <filter id="filter0_d_1639_551" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                <feOffset dx="2" dy="2" />
                                                <feGaussianBlur stdDeviation="2" />
                                                <feComposite in2="hardAlpha" operator="out" />
                                                <feColorMatrix type="matrix" values="0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0 0.7625 0 0 0 0.25 0" />
                                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1639_551" />
                                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1639_551" result="shape" />
                                            </filter>
                                        </defs>
                                    </svg>
                                </a>
                            </div>
                            <form>
                                  <input type="text" placeholder=' Name'/>
                                  <input type="text" placeholder='Surname'/>
                                  <input type="email" id='email' name='email' placeholder=' Email' required />
                                  <input type="password" placeholder=' Password' />
                            </form>
                            <div className="term">
                                
                                <input type="checkbox" />
                                <span>I agree to the <a href="">terms of services</a> and <a href="">privacy policy</a></span>
                            </div>
                            
                            <button type='submit'>Create an account</button>
 
                        </div>
                        <span>Already have an account ?<Link to="/loginPage">Login</Link></span>




                    </div>
                  
                </div>
            </div>
    </>
  )
}

export default Register