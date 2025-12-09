import React from 'react'

const Enagement = ({data}) => {
    return (

        <>
            <div className="grid grid-cols-2 sm:grid-cols-4  gap-4 p-4">
                {data.map((item, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                        <img src={item.img} alt={item.title} className="w-full h-auto rounded-lg object-cover" />
                        <p className="mt-2 text-base font-medium">{item.title}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Enagement