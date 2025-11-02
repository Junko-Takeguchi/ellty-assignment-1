import React, { useState } from "react";
import SelectAll from "./SelectAll";
import PageList from "./PageList";
import DoneButton from "./DoneButon";

const PageSelector: React.FC = () => {
  const pages = ["Page 1", "Page 2", "Page 3", "Page 4"];
  const [selectedPages, setSelectedPages] = useState<string[]>([]);

  const allSelected = selectedPages.length === pages.length;

  const toggleAll = () => {
    if (allSelected) setSelectedPages([]);
    else setSelectedPages(pages);
  };

  const togglePage = (page: string) => {
    setSelectedPages((prev) =>
      prev.includes(page)
        ? prev.filter((p) => p !== page)
        : [...prev, page]
    );
  };

  return (
    <div className="w-fit h-fit bg-white border border-[#EEEEEE] rounded-md shadow-[0_0_4px_rgba(20,20,20,0.1),0_8px_15px_rgba(20,20,20,0.12)] p-2 flex flex-col">
      <SelectAll checked={allSelected} onToggle={toggleAll} />

      <hr className="border-t border-[#CDCDCD] mx-4" />

      <PageList
        pages={pages}
        selectedPages={selectedPages}
        onTogglePage={togglePage}
      />

      <hr className="border-t border-[#CDCDCD] mx-4 my-2" />

      <DoneButton selectedPages={selectedPages} />
    </div>
  );
};

export default PageSelector;
