import React from "react";

interface DoneButtonProps {
  selectedPages: string[];
}

const DoneButton: React.FC<DoneButtonProps> = ({ selectedPages }) => {
  return (
    <div className="px-4 pb-2">
      <button
        onClick={() => alert(`Selected: ${selectedPages.join(", ")}`)}
        className="w-full bg-[#FFCE22] text-[#1F2128] text-sm font-montserrat rounded-md py-2 hover:bg-[#ffd84d] transition"
      >
        Done
      </button>
    </div>
  );
};

export default DoneButton;
