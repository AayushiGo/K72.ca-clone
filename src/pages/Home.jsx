import React from "react";
import Video from "../components/home/Video";
import HomeTopTxt from '../components/home/HomeTopTxt'
import HomeBtmTxt from '../components/home/HomeBtmTxt'


const Home = () => {
  return (
    <div>
      <div className="w-screen h-screen fixed">
        <Video />
      </div>
      <div className="w-screen h-screen relative flex flex-col justify-between overflow-x-hidden">
        <HomeTopTxt />
        <HomeBtmTxt />
      </div>
    </div>
  );
};

export default Home;
