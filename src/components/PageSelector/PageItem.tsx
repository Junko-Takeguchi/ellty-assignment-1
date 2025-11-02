import React from "react";
import Checkbox from "./CheckBox";

interface PageItemProps {
  page: string;
  checked: boolean;
  onToggle: () => void;
}

const PageItem: React.FC<PageItemProps> = ({ page, checked, onToggle }) => {
  return (
    <div className="flex justify-between items-center px-[22px] py-2 w-[370px] bg-white hover:bg-gray-50 transition">
      <span className="text-[#1F2128] font-montserrat text-[14px] leading-[130%]">
        {page}
      </span>
      <Checkbox checked={checked} onChange={onToggle} />
    </div>
  );
};

export default PageItem;
