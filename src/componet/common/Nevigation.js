import React, { useState } from 'react'
import mainlogo from '../assets/Mainlogo.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MdKeyboardArrowRight, MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight, MdOutlineMissedVideoCall } from 'react-icons/md'
import { IoBagOutline, IoCallOutline, IoLogoLinkedin, IoMenuSharp, IoSearch } from 'react-icons/io5'
import { GoHeart, GoPerson } from 'react-icons/go'
import Dimoundvideoleft from '../assets/Dimoundvideoleft.png'
import ButtonProps from '../ButtonPropes/buttonpropes'
import ring1 from '../assets/Ring1.png'
import hover2 from '../assets/hover2.png'
import Ringes from '../TypesofRings/Ringes'
import Dimound from '../DimoundGrid/Dimound'
import ovel from '../assets/ovel.png'
import promot from '../assets/Promote.png'
import Enagement from '../Popularenagementring/Enagement'
import four1 from '../assets/four1.png'
import gridrightimg from '../assets/girdrightimg.png'
import Dimoundleftgrid from '../assets/Dimoundleftgrid.png'
import F4fav1 from '../assets/F4fav1.png'
import Foreverfav from '../Foreverfavorite/Foreverfav'
import shopsec from '../assets/Shopsec.png'
import { FaArrowRight, FaFacebook, FaInstagram, FaPinterestP, FaSearch, FaYoutube } from 'react-icons/fa'
import { LuMessageCircle } from 'react-icons/lu'
import ProperRing from '../assets/ProperRing.png'
import nature from '../assets/nature.png'
import { TfiEmail } from 'react-icons/tfi'
import { SiVexxhost } from 'react-icons/si'
import Slider from 'react-slick'
import BGleaves from '../assets/BGleaves.png'
function Nevigation({ children }) {
    const [isOpen, setisOpen] = useState(false)

    const categories = [
        {
            title: "Engagement Rings",
            img: ring1,
            hoverImg: hover2,
        },
        {
            title: "Women's Wedding Rings",
            img: ring1,
            hoverImg: hover2,
        },
        {
            title: "Men's Wedding Rings",
            img: ring1,
            hoverImg: hover2,
        },
        {
            title: "Gemstone Rings",
            img: ring1,
            hoverImg: hover2,
        },
        {
            title: "Fine Jewelry",
            img: ring1,
            hoverImg: hover2,
        },
        {
            title: "Best Sellers",
            img: ring1,
            hoverImg: hover2,
        },
    ];
    const diamondShapes = [
        { name: "Oval", img: ovel },
        { name: "Round", img: ovel },
        { name: "Emerald", img: ovel },
        { name: "Marquise", img: ovel },
        { name: "Radiant", img: ovel },
        { name: "Pear", img: ovel },
        { name: "Elongated Cushion", img: ovel },
        { name: "Cushion", img: ovel },
        { name: "Princess", img: ovel },
        { name: "Asscher", img: ovel },
    ];
    const ringsData = [
        {
            title: 'Solitaire Rings',
            img: four1,
        },
        {
            title: 'Nature Inspired Rings',
            img: four1,
        },
        {
            title: 'Three Stone Rings',
            img: four1,
        },
        {
            title: 'Bridal Sets',
            img: four1,
        },
    ];
    const ringCategories = [
        { label: "Eternity Rings", imgSrc: Dimoundleftgrid },
        { label: "Bezel Rings", imgSrc: Dimoundleftgrid },
        { label: "Curved Rings", imgSrc: Dimoundleftgrid },
        { label: "Lab Diamond Rings", imgSrc: Dimoundleftgrid },
    ];

    const Favoriteever = [
        {
            image: F4fav1,
            title: "Perfect 4-Prong Certified Lab Diamond Stud Earrings",
            subtitle: "(2 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Jane Goodall Leaf Lab Diamond Pendant Necklace",
            subtitle: "",
        },
        {
            image: F4fav1,
            title: "6.5 in. Petite Lab Diamond Tennis Bracelet",
            subtitle: "(1 1/2 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Toi et Moi London Blue Topaz and Lab Alexandrite Cocktail Ring",
            subtitle: "",
        },
        {
            image: F4fav1,
            title: "Star Lab Diamond Medallion Necklace",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },
        {
            image: F4fav1,
            title: "Taylor Lab Diamond Huggie Earrings",
            subtitle: "(1/3 ct. tw.)",
        },

    ];

    const NextArrow = ({ onClick }) => (
        <div
            className="absolute top-1/2 right-[10px] sm:right-[-35px] transform -translate-y-1/2  text-black rounded-full w-10 h-12 flex items-center justify-center cursor-pointer z-10"
            onClick={onClick}
        >
            <MdOutlineKeyboardArrowRight className='text-[100px]' />
        </div>
    );

    const PrevArrow = ({ onClick }) => (
        <div
            className="absolute top-1/2 left-[10px] sm:left-[-35px] transform -translate-y-1/2  text-black rounded-full w-10 h-12 flex items-center justify-center cursor-pointer z-10"
            onClick={onClick}
        >
            <MdOutlineKeyboardArrowLeft className='text-[100px]' />
        </div>
    );

    const smallside = {
        infinite: false,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: true,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: true,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    arrows: true,
                    centerPadding: '0px',
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true,
                    centerPadding: '0px',
                }
            }
        ]
    };

    const smallsideright = [
        {
            title: "Signature Collections",
            img: nature,
        },
        {
            title: "Signature Collections",
            img: nature,
        },
        {
            title: "Signature Collections",
            img: nature,
        },
        {
            title: "Signature Collections",
            img: nature,
        },
        {
            title: "Signature Collections",
            img: nature,
        },
    ]
    return (
        <>
        {/* main nav */}
            <div>
                <div className='fixed top-0 left-0 w-screen z-40'>
                    <div>
                        <div className='bg-darkTral text-white w-full tracking-wide text-center text-[10px] sm:text-[14px] py-[2px]'>
                            <p>ENDS SOON! Receive a $250 Gift Card With Purchase Over $1000. </p>
                        </div>
                    </div>


                    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
                        <div className="flex items-center gap-4 md:hidden">
                            <IoMenuSharp className='text-[25px]' onClick={() => setisOpen(!isOpen)} />
                            <span className='text-[25px]'><MdOutlineMissedVideoCall /></span>
                        </div>
                        {/* Left: Phone and Links */}
                        <div className="hidden sm:flex items-center gap-4 text-sm text-gray-700">
                            <span>800.691.0952</span>
                            <span>Stores</span>
                            <span className="flex items-center gap-1 px-2">
                                <span className='text-[25px]'><MdOutlineMissedVideoCall /></span>
                                <span className='hidden lg:block'>Virtual Appointment</span>
                            </span>
                        </div>


                        {/* Center: Logo */}
                        <div className="text-center sm:pt-[15px] sm:pr-[30px] px-3">
                            <img src={mainlogo} />
                        </div>

                        {/* Right: Icons */}
                        <div className="hidden sm:flex items-center gap-4 text-xl ">
                            <span ><IoSearch /></span>
                            <span ><GoPerson /></span>
                            <span ><GoHeart /></span>
                            <span ><IoBagOutline /></span>
                            <span className="text-sm">🇺🇸 USD</span>
                        </div>

                        <div className='flex sm:hidden items-center gap-4 text-xl'>
                            <span><IoCallOutline /></span>
                            <span><IoBagOutline /></span>
                        </div>
                    </nav>

                    {/* Bottom Navigation Links */}
                    <div className='hidden sm:block bg-white'>
                        <div className="flex justify-center gap-12 text-sm py-2 border-b border-gray-200 tracking-wide">
                            <a href="#">ENGAGEMENT RINGS</a>
                            <a href="#">WEDDING RINGS</a>
                            <a href="#">DIAMONDS</a>
                            <a href="#">GEMSTONES</a>
                            <a href="#">JEWELRY</a>
                            <a href="#">GIFTS</a>
                            <a href="#">ABOUT</a>
                        </div>
                    </div>
                    <div className='sm:hidden bg-white px-2 py-1'>
                        <div className="flex items-center border border-gray-300 px-4 py-1 w-full max-w-md">
                            <input
                                type="text"
                                placeholder="Search"
                                className="flex-grow outline-none bg-transparent text-black"
                            />
                            <FaSearch className="text-black ml-2" />
                        </div>
                    </div>
                </div>
            </div>
        {/* page with image and text flex */}
            <div className='lg:flex pt-[70px] sm:pt-[140px]  bg-gray-200'>
                <div>
                    <img src={Dimoundvideoleft} className='w-full' />
                </div>
                <div className='mx-auto my-auto text-center sm:'>
                    <div>
                        <p className='text-[35px] sm:text-[40px] tracking-wide'>Signature Collections</p>
                        <p className='text-[#163E42] text-[14px] '>Every detail matters. Discover the making of our Signature<br /> Collections.</p>
                    </div>

                    <div className="md:flex gap-4 p-6 space-y-1">
                        <button
                            className={`bg-darkTral w-full text-white px-6 py-3 font-medium rounded-sm hover:opacity-90 transition ease-in-out`}>
                            Shop Signature Collections
                        </button><br />
                        <button
                            className={`bg-darkTral w-full text-white px-6 py-3 font-medium rounded-sm hover:opacity-90 transition ease-in-out`}>
                            Shop Signature Collections
                        </button>
                    </div>
                </div>
            </div>

            <br />
            <br />

            <div>
                <div className='lg:pl-[45px] pl-3'>
                    <p className='md:text-[40px] text-[20px] tracking-wide'>Shop Jewelry by Category</p>
                    <p className='text-[#163E42]'>Thoghtfully designed Collections for the big day and every day.</p>
                </div>
                <Ringes data={categories} />
            </div>

            <div className="flex flex-col lg:flex-row items-start justify-between gap-8 p-4 overflow-x-hidden">
                {/* Left Side */}
                <div className="flex flex-col items-center lg:items-center lg:justify-center lg:w-1/3 md:mb-6 lg:mb-0 text-center mt-10">
                    <h2 className="text-2xl text-center font-serif tracking-wider mb-4">
                        Shop Diamonds by Shape
                    </h2>

                    <img
                        src={ProperRing}
                        alt="Big Diamond Ring"
                        className="hidden lg:block w-[350px] max-w-[250px] md:max-w-[250px]"
                    />
                </div>

                {/* Right Side */}
                <div className="w-full lg:w-2/3">
                    {/* <Dimound data={diamondShapes} /> */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-4 py-6">
                        {diamondShapes.map((item, index) => (
                            <div key={index} className="text-center group">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="mx-auto w-[100px] max-w-[100px] md:max-w-[140px] lg:max-w-[160px]"
                                />
                                <div className="relative mt-2 inline-block">
                                    <span className="text-sm">{item.name}</span>
                                    <span className="block h-0.5 w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>





            <div className="relative bg-[#1c4446] flex items-center justify-start p-4 md:p-0 px-6 mx-10 overflow-hidden">
                {/* Card Image */}
                <div className="w-32 md:w-48 mx-auto md:mr-8 flex-shrink-0">
                    <img
                        src={promot}
                        alt="Brilliant Earth Gift Card"
                        className="w-full h-auto object-contain"
                    />
                </div>

                {/* Text */}
                <div className="text-white mx-auto flex flex-col justify-center">
                    <p className="uppercase text-sm md:text-base mb-1">ENDS SOON!</p>
                    <p className="text-sm md:text-lg font-bold mb-1">
                        RECEIVE A <span className="font-extrabold">$250 GIFT CARD</span>{" "}
                        WITH PURCHASE OVER $1,000.
                    </p>
                    <p className="italic text-xs md:text-sm">
                        Applies to a future purchase of $250 or more.
                    </p>
                </div>

                {/* See Terms link bottom right */}
                <div className="absolute bottom-2 right-4 text-white text-[10px] md:text-xs underline">
                    <a href="#">See Terms</a>
                </div>
            </div>


            <div>
                <div className='lg:pl-[20px] pl-3 mt-5'>
                    <p className='md:text-[35px] text-[20px] tracking-wide'>Popular Engagement Rings</p>
                    <p className='text-[#163E42]'>Artistry and craftsmanship in every detail.</p>
                </div>
                <Enagement data={ringsData} />
            </div>


            <section className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex flex-col lg:flex-row lg:space-x-12">
                    {/* Hero section on left */}
                    <div className="lg:w-1/2 relative mb-8 lg:mb-0">
                        <img
                            src={gridrightimg}
                            alt="Stacked Rings"
                            className="w-full h-[590px] object-cover shadow-md"
                        />
                        {/* Caption container */}
                        <div className="absolute left-8 bottom-8">
                            <h2 className="text-4xl font-serif text-white mb-4 drop-shadow-lg">
                                Start Your Stack
                            </h2>
                            <button className="px-6 py-2 border border-white text-white font-medium rounded shadow-md hover:bg-white hover:text-black transition">
                                Shop Now
                            </button>
                        </div>
                    </div>

                    {/* Right-hand grid */}
                    <div className="lg:w-1/2 flex flex-col">
                        {/* Top title above grid */}
                        <h2 className="text-3xl font-serif text-gray-800 mb-6 px-3">
                            Our Must‑Have Rings
                        </h2>

                        {/* Grid container */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 px-3">
                            {ringCategories.map((cat, idx) => (
                                <div
                                    key={idx}
                                    className="hover:shadow-lg transition-shadow cursor-pointer"
                                >
                                    <img
                                        src={cat.imgSrc}
                                        alt={cat.label}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="py-2">
                                        <h3 className="text-lg font-medium text-gray-800">
                                            {cat.label}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <div>
                <p className='text-[35px] sm:pl-[40px] text-darkTral '>Forever Favorite</p>
                <div>
                    <Foreverfav data={Favoriteever} />
                </div>
            </div>

            <br />
            <div className='lg:flex bg-gray-200'>
                <div>
                    <img src={shopsec} className='w-full' />
                </div>
                <div className='mx-auto my-auto text-center'>
                    <div>
                        <p className='text-[35px] sm:text-[40px] font-thin'>We`re Here for You, In Person and Online</p>
                        <p className='text-[#163E42] text-[14px] '>Whether it’s at a store near you or online, we curate your appointment just for you.</p>
                    </div>

                    <div className="md:flex gap-4 p-6 space-y-1">
                        <button
                            className={`border border-darkTral w-full text-darkTral hover:bg-teal-900 hover:text-white px-6 py-3 font-medium rounded-sm hover:opacity-90 transition ease-in-out`}>
                            visit a showroom
                        </button><br />
                        <button
                            className={`border border-darkTral w-full text-darkTral hover:bg-teal-900 hover:text-white px-6 py-3 font-medium rounded-sm hover:opacity-90 transition ease-in-out`}>
                            Shop Signature Collections
                        </button>
                    </div>
                </div>
            </div>


            {isOpen && (
                <div
                    className="fixed inset-0  bg-opacity-30 z-40"
                    onClick={() => setisOpen(false)}
                />
            )}
            <div className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} z-50 transition-transform duration-300 ease-in-out fixed top-0 left-0 w-[300px] h-screen shadow-2xl bg-white`}>
                <div className='px-2 py-2'>
                    <div className="flex items-center border border-gray-300 px-4 py-1 w-full max-w-md">
                        <input
                            type="text"
                            placeholder="Search"
                            className="flex-grow outline-none bg-transparent text-black"
                        />
                        <FaSearch className="text-black ml-2" />
                    </div>

                    <div className='space-y-2'>

                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>ENGAGEMENT RINGS</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>WEDDING RINGS</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>DIAMONDS</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>GEMSTONES</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>JEWELRY</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>GIFTS</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>ABOUT</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <p className='text-[12px] tracking-wider font-normal'>OUR STORIES</p>
                            </div>
                            <MdKeyboardArrowRight />
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <MdOutlineMissedVideoCall />
                                <p className='text-[12px] tracking-wider font-normal'>VIRTUAL APPOINTMENT</p>
                            </div>
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <LuMessageCircle />
                                <p className='text-[12px] tracking-wider font-normal'>CONTECT US</p>
                            </div>
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <GoPerson />
                                <p className='text-[12px] tracking-wider font-normal'>SIGN IN</p>
                            </div>
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <GoHeart />
                                <p className='text-[12px] tracking-wider font-normal'>WISH LIST</p>
                            </div>
                        </div>
                        <hr />
                        <div className='flex justify-between mt-2 items-center cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <IoBagOutline />
                                <p className='text-[12px] tracking-wider font-normal'>MY BAG</p>
                            </div>
                        </div>
                        <hr />
                    </div>
                </div>
            </div>



            {children}
            {/* start */}
            <br />
            <div className="bg-cover bg-center text-white hover:cursor-pointer py-12 px-4 sm:px-8 md:px-16" style={{ backgroundImage: `url(${BGleaves})` }}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-center mb-10">We’ve Got You Covered</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center text-sm sm:text-base font-medium">
                    <div>
                        <p>FREE LIFETIME<br />WARRANTY</p>
                    </div>
                    <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-4">
                        <p>FREE DIAMOND<br />UPGRADE</p>
                    </div>
                    <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-4">
                        <p>FREE SHIPPING<br />BOTH WAYS</p>
                    </div>
                    <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-4">
                        <p>FREE 30 DAY RETURNS &<br />EXCHANGES</p>
                    </div>
                    <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-4">
                        <p>FREE 60 DAY<br />RESIZES</p>
                    </div>
                </div>
            </div>
            {/* end */}

            {/* start */}
            <div className="grid grid-cols-1 lg:grid-cols-2 px-4 sm:px-8 lg:px-20 py-10 gap-10">
                {/* Left: Large Image */}
                <div className="flex justify-center">
                    <img
                        src={nature}
                        alt="Main"
                        className="h-[300px] sm:h-[400px] md:h-[500px] lg:h-[650px] w-full max-w-[700px] object-cover rounded-lg"
                    />
                </div>

                {/* Right: Text + Small Slider */}
                <div className="text-center space-y-12">
                    <div className="space-y-4">
                        <span className="font-serif text-sm sm:text-base">
                            20 YEARS OF OUR MISSION
                        </span>
                        <h1 className="font-medium font-serif text-[18px] sm:text-[22px] lg:text-[25px] py-3 leading-relaxed">
                            From our pioneering diamond standards to our{" "}
                            <br className="hidden sm:block" />
                            unmatched transparency, we're redefining what it{" "}
                            <br className="hidden sm:block" />
                            means to design, craft, and experience jewelry that
                            <br className="hidden sm:block" />
                            makes a real difference.
                        </h1>
                        <a href="#" className="underline font-serif text-sm sm:text-base">
                            Learn more
                        </a>
                    </div>

                    <div className="flex justify-center">
                        <Slider {...smallside} className="w-full max-w-lg">
                            {smallsideright.map((item, index) => (
                                <div key={index}>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="h-[250px] w-[250px] object-cover mx-auto"
                                    />
                                    <span className=''>{item.title}</span>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            </div>
            {/* end */}

            {/* footer */}
            {/* start */}
            <footer className="bg-white text-gray-800 text-sm border-t mt-10 px-6 py-10">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-8">

                    <div>
                        <h3 className="font-semibold mb-2">ABOUT</h3>
                        <ul className="space-y-1">
                            <li>Our Story</li>
                            <li>Our Mission</li>
                            <li>Responsible Sourcing</li>
                            <li>Sustainability Goals</li>
                            <li>How We Give Back</li>
                            <li>Our People</li>
                            <li>Brilliant Earth Reviews</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">ORDERS</h3>
                        <ul className="space-y-1">
                            <li>Track Your Order</li>
                            <li>Free 30 Day Returns</li>
                            <li>Free Shipping Both Ways</li>
                            <li>Free Lifetime Warranty</li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="font-semibold mb-2">CONTACT US</h3>
                        <ul className="space-y-1">
                            <li>Live Chat</li>
                            <li>Book Appointment</li>
                            <li>Stores</li>
                            <li>Email Us</li>
                            <li>800.691.0952</li>
                            <li>Affiliates</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">EDUCATION</h3>
                        <ul className="space-y-1">
                            <li>Blog</li>
                            <li>4 C's of Diamond Guide</li>
                            <li>Lab Grown Diamond Guide</li>
                            <li>Moissanite vs. Diamond Guide</li>
                            <li>Free Ring Sizer + Ring Size Chart</li>
                            <li>Careers</li>
                            <li>Investor Relations</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">CUSTOMER SERVICE</h3>
                        <ul className="space-y-1">
                            <li>We’ve Got You Covered</li>
                            <li>FAQs</li>
                            <li>Jewelry Financing</li>
                            <li>Lifetime Diamond Upgrade</li>
                            <li>Promo Codes & Offers</li>
                            <li>Refer a Friend</li>
                            <li>Accessibility</li>
                            <li>Accessibility Info</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">SIGN UP</h3>
                        <div className="flex items-center mb-3 gap-2">
                            <TfiEmail className='text-[20px]' />
                            <span>Email me updates and offers</span>
                        </div>
                        <div className="flex">
                            <input type="email" placeholder="Your Email Address" className="border border-gray-300 p-2 w-full" />
                            <button className="bg-teal-900 text-white px-4"> <FaArrowRight /> </button>
                        </div>
                        <div className="flex space-x-4 mt-4 text-xl">
                            <FaYoutube className='text-[25px]' />
                            <FaInstagram className='text-[25px]' />
                            <FaFacebook className='text-[25px]' />
                            <FaPinterestP className='text-[25px]' />
                            <SiVexxhost className='text-[25px]' />
                            <IoLogoLinkedin className='text-[25px]' />
                        </div>
                    </div>

                </div>

                <div className="border-t mt-10 pt-4 text-center text-xs text-gray-500">
                    <p className="mb-2 ">
                        ©2025 Brilliant Earth, LLC  |
                        Terms & Conditions  |
                        Privacy Policy  |
                        Interest-Based Ads  |
                        Do Not Sell or Share My Personal Information  |
                        CA Transparency Act  |
                        CPRA  |
                        Site Map
                    </p>
                    <p> AUD  |  CAD  |  GBP  |  USD </p>
                </div>
            </footer>
            {/* end */}


        </>
    )
}

export default Nevigation