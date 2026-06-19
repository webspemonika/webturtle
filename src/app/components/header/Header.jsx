import React from 'react';
// import { Image } from 'next/image';
import Link from 'next/link';
import MobileMenu from '@/utils/mobile-menu/MobileMenu';

const Header = () => {
    return (
        <section className="py-2 border-b border-b-border-gray mb-4 ">
            <div className="container">

{/* desktop layout start  */}
{/* desktop layout end  */}
                <div className="flex justify-between items-center">
                    {/* nav-logo start  */}
                    <div className="hidden lg:block">
                        <Link href="/">
                            <h1 className="white-sm-text "> Monika Akther </h1>
                            <p className="muted-gray-xs-text mt-1"> laravel developer & Problem solver </p>
                        </Link>

                    </div>
                    {/* nav-logo end---------------- */}


                    {/* mobile menu start  */}

                    <MobileMenu/>


                    {/* mobile menu end */}


                    {/* nav-link start  */}
                    <nav className="">
                        <ul className=''>
                            <ul className='text-white hidden lg:flex space-x-10'>
                                <li> <Link  href="#hero"        className=' white-base-text ' > home </Link> </li>
                                <li> <Link  href="#resume"      className=' white-base-text ' > resume </Link> </li>
                                <li> <Link  href="#skill"       className=' white-base-text '> skill </Link> </li>
                                <li> <Link  href="#project"     className=' white-base-text ' > project </Link> </li>
                                <li> <Link  href="#testimonial" className=' white-base-text ' > testimonial </Link> </li>
                                <li> <Link  href="#contact"     className=' white-base-text ' > contact </Link> </li>
                            </ul>
                        </ul>
                    </nav>
                    {/* nav-link end ---------------------*/}


                </div>




            </div>  {/* container end */}

        </section>
    );
};

export default Header;



// const Header = () => {
//   const [scroll, setScroll] = useState(false);
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [showCrossIcon, setShowCrossIcon] = useState(false);
//   const mouseMoveHandler = (e) => {
//     // overlay এর relative position থেকে mouse position বের করুন
//     const rect = e.currentTarget.getBoundingClientRect();
//     setMousePosition({
//       x: e.clientX - rect.left,
//       y: e.clientY - rect.top
//     });
//   };
//   // Scroll detection effect......
//   const scrollHandler = () => {
//     if (window.scrollY > 60) {
//       setScroll(true);
//     } else {
//       setScroll(false);
//     }
//   };
//   useEffect(() => {
//     window.addEventListener('scroll', scrollHandler);
//     return () => window.removeEventListener('scroll', scrollHandler);
//   }, []);

//   // mobile menu ...
//   const handleMenuClose = () => { setMobileMenu(false) };
//   return (
//     // fixed position dila perfectly kaj korcha. but i want to sticky
//     <header className={` py-5 w-full fixed top-0 left-0 z-1000 transition-all duration-700 
//         ${scroll ? '  bg-white/10 backdrop-blur-xl  shadow-xl' : ''}`
//     }>
//       <nav
//         className={` w-full`}
//       >
//         <div className="container">
//           <div className="flex justify-between items-center lg:px-0 px-3">
//             {/* left content start.......... */}
//             {/* logo.. */}
//             <Link
//               to="/">
//               <img
//                 src="/logos/nav-logo.png"
//                 alt="nav-logo"
//               />
//             </Link>
//             {/* left content end........ */}

//             {/* 2.sidebar container .... */}
//             <div
//               className={`fixed top-0 left-0 h-screen w-[70vw] bg-black z-120
//                           transform transition-all duration-1500 ease-in-out  
//                           ${mobileMenu ? 'translate-x-0 opacity-100 visible  ' : '-translate-x-full opacity-0 invisible '}`}
//               onMouseEnter={() => setShowCrossIcon(false)}
//             >
            
//             </div>

//             {/* mobile sidebar end.... */}

//             {/* dark mode and light mode */}
//           <DarkLightMode/>
//             {/* right content end.... */}
//           </div>
//         </div>
//       </nav>

//     </header>
//   );
// };

// export default Header;