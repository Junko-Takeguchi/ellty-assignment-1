import React from "react";
import Checkbox from "./CheckBox";

interface SelectAllProps {
  checked: boolean;
  onToggle: () => void;
}

const SelectAll: React.FC<SelectAllProps> = ({ checked, onToggle }) => {
  return (
    <div className="flex justify-between items-center px-[22px] py-2 w-[370px] bg-white">
      <span className="text-[#1F2128] font-montserrat text-[14px] leading-[130%]">
        All pages
      </span>
      <Checkbox checked={checked} onChange={onToggle} />
    </div>
  );
};

export default SelectAll;
