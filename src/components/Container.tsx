import React from "react";
import PageSelector from "./PageSelector/PageSelector";

const Container: React.FC = () => {
  return (
    <div
      className="relative w-[578px] h-screen bg-white flex justify-center items-centre pt-32"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <PageSelector />
    </div>
  );
};

export default Container;
