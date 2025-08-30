import React from "react";
import { Link } from "react-router-dom";

const HomeBtmTxt = () => {
  return (
    <div className="font-[Lau-500] uppercase flex items-center justify-center gap-2  ">
      <div className="border-3 h-24 flex items-center px-10 border-white rounded-full  hover:text-[#D3FD50] hover:border-[#D3FD50] ">
        <Link to={'/projects'} className="text-[6.5vw] mt-3 ">
          Projects
        </Link>
      </div>
      <div className="border-3 h-24 flex items-center px-10 border-white rounded-full hover:text-[#D3FD50] hover:border-[#D3FD50] ">
      <Link to={'/agence'} className="text-[6.5vw] mt-3 ">
          Agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBtmTxt;
