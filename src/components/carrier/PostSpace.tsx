import React from 'react';
import CartrexLogo from '../../assets/icons/cartrex- logo1 1.svg';
import Cornerbutton from '../../assets/icons/Cornerbutton.svg';
import ChevronDown from '../../assets/icons/Chevrondown.svg';
import Menu from '../../assets/icons/Menu.svg';
import Truck from '../../assets/icons/Truck.svg';
import Line from '../../assets/icons/Line.svg';
import Location from '../../assets/icons/Map pin.svg';

export default function PostSpace() {
    return (
        <div>
            <div className='flex flex-col items-center w-full h-full px-page-sm bg-gradient-to-b from-orange to-yellow'>
                <div className='flex h-[120px] min-h-[100px] px-xxl py-md justify-center items-center flex-shrink-0 self-stretch shadow-[0_2px_10px_0_rgba(50,50,71,0.15)]'>
                    <div className='flex justify-between items-center flex-1 self-stretch'>
                        <img src={CartrexLogo} alt="" className='w-24' />
                        <div className='flex items-center gap-4'>
                            <div className='flex h-[50px] px-xs justify-end items-start rounded-[16px_0_16px_0] border border-mid_blue bg-white shadow-[0_2px_10px_0_rgba(50,50,71,0.15)]'>
                                <div className='flex px-[16px_4px_8px_16px] py-[8px] justify-center items-center gap-md self-stretch rounded-[10px_0]'>
                                    <p className='text-gray_1 text-center font-secondary text-scale_4 font-bold leading-[100%] tracking-[1.2px] uppercase'>
                                        POST A SPACE
                                    </p>
                                </div>
                                {/* - arrow icon w-20px h-20px as-ratio-1/1 */}
                            </div>
                            <div className='flex p-sm justify-center items-center rounded-[4px_0_0_0] border border-bright_blue bg-white shadow-[0_2px_10px_0_rgba(50,50,71,0.15)]'>
                                {/* - menu icon w-32px h-32px */}
                                <img src={Menu} alt="" className='w-8 h-8' />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center flex-1 self-stretch px-xxl py-10 gap-xl rounded-tl-lg rounded-tr-lg bg-white shadow-md">
                    <div className='flex items-center content-center flex-wrap self-stretch gap-y-md gap-x-0 border-b border-bright_blue pb-sm'>
                        <div className='text-dark_blue font-primary font-semi_bold text-[40px] leading-[48px] tracking-[0.8px] uppercase'>
                            POST A SPACE
                        </div>
                    </div>

                    {/* space detail */}
                    <div className='flex flex-col items-center w-[660px] gap-xl'>
                        <div className='flex flex-col items-start w-[660px]'>
                            <div className='flex h-12 justify-end items-start self-stretch bg-bright_blue shadow-[0_2px_10px_0_rgba(50,50,71,0.15)]'>
                                <div className='flex items-center flex-1 self-stretch px-md py-sm gap-[10px]'>
                                    <img src={Truck} alt="" className='h-6' />
                                    <img src={Line} alt="" className='w-1 h-7' />
                                    <span className='text-white font-primary font-semi_bold text-scale_4 leading-[24px] tracking-[0.48px]'>
                                        Space Details
                                    </span>
                                </div>
                                <img src={Cornerbutton} alt="" className='w-12 h-12' />
                            </div>
                            <div className='flex flex-col justify-center items-center self-stretch p-xl gap-md rounded-b-sm border border-gray_3 bg-white'>
                                {/* 1st dropdown */}
                                <div className='flex flex-col items-center gap-md self-stretch'>
                                    <div className=' flex flex-col items-start gap-xs self-stretch'>
                                        <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                            Select Your Truck
                                        </span>
                                        <div className='flex h-xl items-center self-stretch relative  '>
                                            <select name="" id="" className='appearance-none text-gray_1 font-body text-scale_2 font-regular leading-[120%] flex-1 px-sm py-sm rounded-md border border-gray_2 bg-white '>
                                                <option value="" disabled selected>Select</option>
                                                <option value="" >Select 1</option>
                                                <option value="" >Select 2</option>
                                                <option value="" >Select 3</option>
                                            </select>
                                            <img src={ChevronDown} alt="" className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4' />
                                        </div>
                                    </div>
                                </div>
                                <div className=' flex items-start gap-md self-stretch'>
                                    {/* 2nd dropdown */}
                                    <div className=' flex flex-col items-start gap-xs flex-1'>
                                        <div className=' flex flex-col items-start gap-xs self-stretch'>
                                            <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                                Select A Saved Route
                                            </span>
                                            <div className='flex h-xl items-center self-stretch relative  '>
                                                <select name="" id="" className='appearance-none text-gray_1 font-body text-scale_2 font-regular leading-[120%] flex-1 px-sm py-sm rounded-md border border-gray_2 bg-white '>
                                                    <option value="" disabled selected>Select</option>
                                                    <option value="" >Select 1</option>
                                                    <option value="" >Select 2</option>
                                                    <option value="" >Select 3</option>
                                                </select>
                                                <img src={ChevronDown} alt="" className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4' />
                                            </div>
                                        </div>
                                    </div>
                                    {/* 3rd dropdown */}
                                    <div className='flex flex-col items-start gap-xs flex-1'>
                                        <div className=' flex flex-col items-start gap-xs self-stretch'>
                                            <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                                Number of Spaces Available
                                            </span>
                                            <div className='flex h-xl items-center self-stretch relative  '>
                                                <select name="" id="" className='appearance-none text-gray_1 font-body text-scale_2 font-regular leading-[120%] flex-1 px-sm py-sm rounded-md border border-gray_2 bg-white '>
                                                    <option value="" disabled selected>Select</option>
                                                    <option value="" >Select 1</option>
                                                    <option value="" >Select 2</option>
                                                    <option value="" >Select 3</option>
                                                </select>
                                                <img src={ChevronDown} alt="" className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4' />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* origin */}
                        <div className='flex flex-col items-start w-[660px]'>
                            <div className='flex h-12 justify-end items-start self-stretch bg-bright_blue shadow-[0_2px_10px_0_rgba(50,50,71,0.15)]'>
                                <div className='flex items-center flex-1 self-stretch px-md py-sm gap-[10px]'>
                                    <img src={Location} alt="" className='h-6' />
                                    <img src={Line} alt="" className='w-1 h-7' />
                                    <span className='text-white font-primary font-semi_bold text-scale_4 leading-[24px] tracking-[0.48px]'>
                                        Origin
                                    </span>
                                </div>
                                <img src={Cornerbutton} alt="" className='w-12 h-12' />
                            </div>
                            <div className='flex flex-col justify-center items-center self-stretch p-xl gap-md rounded-b-sm border border-gray_3 bg-white'>
                                <div className=' flex flex-col items-center gap-md self-stretch'>
                                    {/* 1st dropdown */}
                                    <div className=' flex flex-col items-start gap-xs self-stretch'>
                                        <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                            Pick Up Location
                                        </span>
                                        <input type='text' className='flex h-xl items-center self-stretch px-sm py-xs rounded-md border border-gray_2 bg-white' />
                                        {/* - location icon */}
                                    </div>
                                </div>
                                <div className=' flex items-start gap-md self-stretch'>
                                    {/* 2nd dropdown */}
                                    <div className=' flex flex-col items-start gap-xs flex-1'>
                                        <div className=' flex flex-col items-start gap-xs self-stretch'>
                                            <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                                Pick Up Date
                                            </span>
                                            <div className='flex h-xl items-center self-stretch relative  '>
                                                <input type='date' className='appearance-none text-gray_1 font-body text-scale_2 font-regular leading-[120%] flex-1 px-sm py-sm rounded-md border border-gray_2 bg-white' />
                                                {/* - date icon */}
                                            </div>
                                        </div>
                                    </div>
                                    {/* 3rd dropdown */}
                                    <div className='flex flex-col items-start gap-xs flex-1'>
                                        <div className=' flex flex-col items-start gap-xs self-stretch'>
                                            <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                                Pick Up Window
                                            </span>
                                            <div className='flex h-xl items-center self-stretch relative  '>
                                                <input className='appearance-none text-gray_1 font-body text-scale_2 font-regular leading-[120%] flex-1 px-sm py-sm rounded-md border border-gray_2 bg-white ' />
                                                {/* - sliders icon */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex flex-col h-xl items-start self-stretch'>
                                    <span className='flex-1 text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                        PickUp Radius
                                    </span>
                                    <div className='flex flex-col items-start gap-1 w-full py-md'>
                                        <div className='flex h-1 flex-1 items-center px-1 rounded-full bg-gradient-to-b from-dark_blue to-bright_blue w-full'>
                                            <span className='flex h-1 flex-1 items-start'></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Destination */}
                        <div className='flex flex-col items-start w-[660px]'>
                            <div className='flex h-12 justify-end items-start self-stretch bg-bright_blue shadow-[0_2px_10px_0_rgba(50,50,71,0.15)]'>
                                <div className='flex items-center flex-1 self-stretch px-md py-sm gap-[10px]'>
                                    <img src={Location} alt="" className='h-6' />
                                    <img src={Line} alt="" className='w-1 h-7' />
                                    <span className='text-white font-primary font-semi_bold text-scale_4 leading-[24px] tracking-[0.48px]'>
                                        Destination
                                    </span>
                                </div>
                                <img src={Cornerbutton} alt="" className='w-12 h-12' />
                            </div>
                            <div className='flex flex-col justify-center items-center self-stretch p-xl gap-md rounded-b-sm border border-gray_3 bg-white'>
                                <div className=' flex flex-col items-center gap-md self-stretch'>
                                    {/* 1st dropdown */}
                                    <div className=' flex flex-col items-start gap-xs self-stretch'>
                                        <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                            Delivery Location
                                        </span>
                                        <input type='text' className='flex h-xl items-center self-stretch px-sm py-xs rounded-md border border-gray_2 bg-white' />
                                        {/* - location icon */}
                                    </div>
                                </div>
                                <div className=' flex items-start gap-md self-stretch'>
                                    {/* 2nd dropdown */}
                                    <div className=' flex flex-col items-start gap-xs flex-1'>
                                        <div className=' flex flex-col items-start gap-xs self-stretch'>
                                            <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                                Delivery Date
                                            </span>
                                            <div className='flex h-xl items-center self-stretch relative  '>
                                                <input type='date' className='appearance-none text-gray_1 font-body text-scale_2 font-regular leading-[120%] flex-1 px-sm py-sm rounded-md border border-gray_2 bg-white' />
                                                {/* - date icon */}
                                            </div>
                                        </div>
                                    </div>
                                    {/* 3rd dropdown */}
                                    <div className='flex flex-col items-start gap-xs flex-1'>
                                        <div className=' flex flex-col items-start gap-xs self-stretch'>
                                            <span className='text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                                Delivery Window
                                            </span>
                                            <div className='flex h-xl items-center self-stretch relative  '>
                                                <input className='appearance-none text-gray_1 font-body text-scale_2 font-regular leading-[120%] flex-1 px-sm py-sm rounded-md border border-gray_2 bg-white ' />
                                                {/* - sliders icon */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex flex-col h-xl items-start self-stretch'>
                                    <span className='flex-1 text-black font-body text-[16px] font-semi_bold leading-[130%] tracking-[-0.16px]'>
                                        Delivery Radius
                                    </span>
                                    <div className='flex flex-col items-start gap-1 w-full py-md'>
                                        <div className='flex h-1 flex-1 items-center px-1 rounded-full bg-gradient-to-b from-dark_blue to-bright_blue w-full'>
                                            <span className='flex h-1 flex-1 items-start'></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
