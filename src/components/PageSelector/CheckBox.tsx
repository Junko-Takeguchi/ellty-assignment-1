import React from "react";

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange }) => {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors duration-150 
        ${checked ? "bg-[#5087F8]" : "bg-white border border-[#E3E3E3]"}
      `}
    >
      {checked && (
        <svg
          width="18"
          height="13"
          viewBox="0 0 18 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.5 6.5L6.5 11.5L16.5 1.5"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
};

export default Checkbox;
