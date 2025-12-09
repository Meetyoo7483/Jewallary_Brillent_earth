import React from 'react';

const ButtonProps = ({ label, }) => {
  return (
    <button
      className={`bg-darkTral text-white px-6 py-3 font-medium rounded-sm hover:opacity-90 transition ease-in-out`}>
        {label}
    </button>
  );
};

export default ButtonProps;
