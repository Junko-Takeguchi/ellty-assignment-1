import React from "react";
import PageItem from "./PageItem";

interface PageListProps {
  pages: string[];
  selectedPages: string[];
  onTogglePage: (page: string) => void;
}

const PageList: React.FC<PageListProps> = ({
  pages,
  selectedPages,
  onTogglePage,
}) => {
  return (
    <div className="h-fit w-fit overflow-y-auto">
      {pages.map((page) => (
        <PageItem
          key={page}
          page={page}
          checked={selectedPages.includes(page)}
          onToggle={() => onTogglePage(page)}
        />
      ))}
    </div>
  );
};

export default PageList;
