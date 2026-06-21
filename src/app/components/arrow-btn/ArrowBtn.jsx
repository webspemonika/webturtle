import React from 'react';
import "./arrow-btn.css";
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6';

const ArrowBtn = ({content,leftArrow,RightArrow}) => {
    return (
        <a
            href="/pdf/sayem.pdf" download={"monika.pdf"}
            className=" arrow-btn text-base text-white font-medium font-rubik capitalize
                        inline-block  px-6 py-3  rounded-lg  bg-[#ff014f] "
        >



            <span className={`arrow left `}> {leftArrow} </span>
            <span className={`text `} > { content}</span>
            <span className={`arrow right `} >  { RightArrow}  </span>



        </a>
    );
};

export default ArrowBtn;