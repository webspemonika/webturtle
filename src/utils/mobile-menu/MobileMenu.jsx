"use client";

import React, { useState } from "react";
import { CgMenuRightAlt } from "react-icons/cg";
import { HiOutlineMenu } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import "./mobile-menu.css";

const MobileMenu = () => {
    const [mobileMenu, setMobileMenu] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [showCrossIcon, setShowCrossIcon] = useState(false);

    const mouseMoveHandler = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const handleMenuClose = () => setMobileMenu(false);

    return (
        <div>
            {/* button */}
            <button onClick={() => setMobileMenu(true)}
                className="lg:hidden inline-flex menu-bar">
                <span className="default-icon"><CgMenuRightAlt /></span>
                <span className="hover-icon"><HiOutlineMenu /></span>
            </button>

            {/* overlay */}
            <div
                onClick={handleMenuClose}
                onMouseMove={mouseMoveHandler}
                onMouseEnter={() => setShowCrossIcon(true)}
                onMouseLeave={() => setShowCrossIcon(false)}
                className={`fixed inset-0 z-110 bg-white/30 lg:hidden transition-all duration-700 
        ${mobileMenu ? "opacity-100 visible" : "opacity-0 invisible"}`}
            >
                {/* custom cursor */}
                {showCrossIcon && (
                    <div
                        className="fixed pointer-events-none "
                        style={{
                            left: `${mousePosition.x}px`,
                            top: `${mousePosition.y}px`,
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        <IoClose className="text-white text-[50px]" />
                    </div>
                )}

                {/* sidebar */}
                <div
                    className={`fixed top-0 left-0 h-screen w-[70vw] bg-black z-120
          transition-all duration-700 
          ${mobileMenu
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-full opacity-0"
                        }`}
                />
            </div>
        </div>
    );
};

export default MobileMenu;