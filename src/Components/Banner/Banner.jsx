import React from "react";
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";
const Banner = () => {
  return (
    <div>
      <h1>
        We Build <br /> <span>Productive</span> Apps
      </h1>
      <p>
        At HERO.IO , we craft innovative apps designed to make everyday life
        simpler, smarter, and more exciting.Our goal is to turn your ideas into
        digital experiences that truly make an impact
      </p>
      <div>
        <button>
          <FaGooglePlay />
          Google Play
        </button>
        <button>
          <FaAppStoreIos />
          App Store
        </button>
      </div>

      <div>
        <img src="/../src/assets/hero.png"></img>
      </div>
    </div>
  );
};

export default Banner;
