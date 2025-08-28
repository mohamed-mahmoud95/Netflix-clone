import React from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Hero_banner from "../../assets/hero_banner.jpg";
import Hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCrds from "../../components/TitleCrds/TitleCrds";
import Footer from "../../components/Footer/Footer";
const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={Hero_banner} alt="" className="banner-img" />
        <div className="hero-caption">
          <img src={Hero_title} alt="" className="caption-img" />
          <p>
            Discovering his ties to a secret ancient order, a young man living
            in modern Istanbul embarks on a quest to save the city from an
            immortal enemy.
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="" />
              play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="" />
              More Info
            </button>
          </div>
          <TitleCrds />
        </div>
      </div>
      <div className="more-card">
        <TitleCrds title={"Only on Netflix"} catagory={"top_rated"} />
        <TitleCrds title={"Upcoming"} catagory={"popular"} />
        <TitleCrds title={"Top Pics For You"} catagory={"upcoming"} />
        <TitleCrds title={"Blockbuster Movies"} catagory={"now_playing"} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
