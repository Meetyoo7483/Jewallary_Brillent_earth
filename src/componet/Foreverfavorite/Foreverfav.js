import React from 'react'
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from 'react-icons/md';
import Slider from 'react-slick';

const Foreverfav = ({ data }) => {
    const NextArrow = ({ onClick }) => (
        <div
            className="absolute top-1/2 right-[10px] transform -translate-y-1/2  text-black rounded-full w-10 h-12 flex items-center justify-center cursor-pointer z-10"
            onClick={onClick}
        >
            <MdOutlineKeyboardArrowRight className='text-[100px]' />
        </div>
    );

    const PrevArrow = ({ onClick }) => (
        <div
            className="absolute top-1/2 left-[10px] transform -translate-y-1/2  text-black rounded-full w-10 h-12 flex items-center justify-center cursor-pointer z-10"
            onClick={onClick}
        >
            <MdOutlineKeyboardArrowLeft className='text-[100px]' />
        </div>
    );

    const Foreverfav = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 3,
        arrows: true,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 766,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            }
        ]
    }
    return (
        <>
                <Slider {...Foreverfav}>
                    {data.map((item, index) => (
                        <div key={index} className="flex flex-col items-center px-2">
                            <img src={item.image} alt={item.title} className="w-full h-auto rounded-lg object-cover" />
                            <p className="mt-2 text-base font-medium hover:text-darkTral">{item.title}</p>
                            <p className=' text-base font-medium hover:text-darkTral '>{item.subtitle}</p>
                        </div>
                    ))}
                </Slider>
        </>
    )
}

export default Foreverfav