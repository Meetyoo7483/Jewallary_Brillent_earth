import React from "react";

const Ringes = ({ data }) => {
  return (
    <div className="px-1 py-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        {data.map((item, index) => (
          <div
            key={index}
            className="text-center overflow-hidden rounded-lg group cursor-pointer"
          >
            <div className="relative aspect-square">
              <img
                src={item.img}
                alt={item.title}
                className="w-[250px] h-[230px] object-cover rounded transition-opacity duration-300 group-hover:opacity-0"
              />
              <img
                src={item.hoverImg}
                alt={item.title}
                className="w-[250px] h-[230px] object-cover rounded absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
            <p className="mt-3 text-base font-medium">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ringes;
