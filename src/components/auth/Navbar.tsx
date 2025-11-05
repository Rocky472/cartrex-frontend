import React from 'react';
import logo from '../../assets/icons/cartrex- logo1 1.svg';



export default function Navbar() {
    return(
        <div className="inline-flex h-[120px] min-h-[100px] px-[48px] py-[16px] justify-center items-center flex-shrink-0 border border-[#F0FBFF]">
        <div className="flex w-[1264px] justify-between items-center self-stretch">
           <img
        src={logo}
        alt="CarTrex Logo" 
       className="w-[124.33px] flex-shrink-0 self-stretch aspect-[124.33/88]"
      />
        </div>
        </div>

    )
}