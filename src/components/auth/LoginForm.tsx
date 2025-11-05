import React from 'react';
import Navbar from './Navbar';
import Arrow from '../../assets/icons/ARROW.png'
import './styles/Loginform.css'


export default function LoginForm() {
    return (
        <div className=" flex w-[1440px] h-[1024px] bg-warm_white">
            <div className="w-[277px] h-[1024px] flex-shrink-0 aspect-[277/1024] bg-[url('src/assets/icons/man_login.png')] bg-[length:555.731%_100.195%] bg-[position:-463.274px_-5.161px] bg-no-repeat bg-[lightgray]">
            </div>
            <div className="flex flex-col gap-8 items-center">
                <Navbar />
                <div className="sigin_outer_div">
                    <div className="siginin_title">Login In</div>
                    <div className="tittle_line"></div>
                    <div className="input_gap">
                        <div className="input_outer_box">
                            <span className="feild_name_text">Email Address</span>
                            <input
                                type="text"

                                className="input_box"
                            />
                        </div>
                        <div className="input_outer_box">
                            <span className="feild_name_text">Password</span>
                            <input
                                type="text"

                                className="input_box"
                            />
                        </div>


                    </div>

                    <div>

                    </div>
                </div>


                <button
                    className="relative flex justify-end items-start w-[130px] h-[50px] p-[4px] rounded-[16px_0_16px_0] bg-[#070054] shadow-[0_4px_4px_rgba(50,50,71,0.10),0_4px_8px_rgba(50,50,71,0.12)] overflow-hidden"
                >

                    <span className="absolute bottom-[18px] left-[25px] text-white font-['Barlow_Semi_Condensed'] font-semibold text-[18px] leading-[120%] tracking-[0.8px] uppercase">
                        LOGIN
                    </span>

                    <img
                        src={Arrow}
                        alt="arrow"
                        className="absolute top-0 right-0 w-[35px] h-[35px] object-cover"
                    />
                </button>


                {/* <div className="signin_button">Sign In</div> */}

            </div>


        </div>

    )
}