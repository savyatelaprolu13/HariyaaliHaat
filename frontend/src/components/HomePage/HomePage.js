import React, { useContext, useRef } from "react";
import { LanguageContext } from "../../contexts/LanguageContext"; // Access language context
import translations from "../../translations/Translations"; // Import translations
import Navbar from "../Navbar/Navbar";
import Categories from "../Catoegories/Categories";
import TypeWriter from "../AutoWritingText/TypeWriter";
import Video from "../ProcessLine/Video";
import KeyFeatures from "../KeyFeatures/KeyFeatures";
import FooterNew from "../Footer/FooterNew";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import "./HomePage.css";

const HomePage = () => {
  const { language, toggleLanguage } = useContext(LanguageContext); // Access language context
  const text = translations[language].homepage; // Fetch translations for homepage
  const welcomeRef = useRef(null); // Reference for the welcome-text section

  const handleLanguageChange = (newLanguage) => {
    toggleLanguage(newLanguage); // Update language context
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar scrollToWelcome={() => welcomeRef.current.scrollIntoView({ behavior: "smooth" })} />
      {/* Header Image */}
      <img
        src={process.env.PUBLIC_URL + "/Navbar/home2.jpg"}
        alt="Homepage Banner"
        className="crop"
      />
      <div className="language-navbar">
          <p>
            <strong>{text.hariyaliHaatAlsoOffersIn}</strong>{" "}
            <a href="#" onClick={() => handleLanguageChange("en")}>English</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("hi")}>हिंदी</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("te")}>తెలుగు</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("ta")}>தமிழ்</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("mr")}>मराठी</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("bn")}>বাংলা</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("bn")}>ગુજરાતી</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("bn")}>മലയാളം</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("bn")}>ਪੰਜਾਬੀ</a>{" | "}
            <a href="#" onClick={() => handleLanguageChange("bn")}>اردو</a>
          </p>
        </div>

      {/* TypeWriter Section */}
      <div className="type-writer-container">
        <TypeWriter
          text={text.welcome}
          textStyle={{
            fontFamily: "Gill Sans",
            fontSize: "20px",
          }}
        />
      </div>

      {/* Overlay Section */}
      <div className="overlay-rectangle"></div>
      <div className="overlay-content">
        <p className="overlay-paragraph">{text.profile}</p>
        <a className="profile" href="/farmer">
          <img
            src={process.env.PUBLIC_URL + "/Profile/farmer.png"}
            alt="Farmer Profile"
            className="img-user"
          />
        </a>
        <p className="profile-name">{text.farmer}</p>
        <a className="profile" href="/consumer">
          <img
            src={process.env.PUBLIC_URL + "/Profile/seller.png"}
            alt="Consumer Profile"
            className="img-user"
          />
        </a>
        <p className="profile-name">{text.consumer}</p>
      </div>

      {/* Get Started Section */}
      <div className="button-container1">
        <button
          onClick={() => (window.location.href = "/register")}
          className="button-register"
        >
          {text.getStarted}
        </button>
      </div>

      {/* Welcome Text */}
      <div ref={welcomeRef} className="welcome-text">
        <span className="welcome">{text.welcome}</span>
      </div>

      {/* Mission Statement */}
      <div className="main-paragraph">
        <p>{text.mission}</p>
      </div>

      {/* Categories Component */}
      <Categories />

      {/* How It Works */}
      <div className="how-it-works">
        <span className="welcome">{text.howItWorks}</span>
        <p className="how-it-works-paragraph">{text.howItWorksText}</p>
        </div>
        <div className="how-to-use">
        <span className="welcome">{text.howToUse}</span>
      </div>
      

      {/* How to Use Section */}
      <div className="how-to-use">
        <video controls width="70%" className="how-it-works-video">
          <source
            src={`${process.env.PUBLIC_URL}/videos/Agriculture Website using Bootstrap.mp4`}
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
      
      {/* Video Section */}
      <div className="video-container">
        <Video />
      </div>

      {/* Our Solution */}
      <div className="our-solution">
        <span className="welcome">{text.ourSolution}</span>
        <p className="how-it-works-paragraph">{text.ourSolutionText}</p>
        <img
          src={process.env.PUBLIC_URL + "/Homepage/venndiagram.png"}
          alt="Venn Diagram"
          className="all-image"
        />
      </div>

      {/* Pricing */}
      <div className="our-solution">
        <span className="welcome">{text.pricing}</span>
        <ul className="list-content">
          {text.pricingList.map((item, index) => (
            <li key={index}>
              <FontAwesomeIcon icon={faCheck} style={{ color: "green" }} /> {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Key Features */}
      <div className="our-solution">
        <span className="welcome">{text.keyFeatures}</span>
        <p className="how-it-works-paragraph">{text.keyFeaturesText}</p>
      </div>

      <KeyFeatures />

      {/* Footer */}
      <FooterNew />
    </div>
  );
};

export default HomePage;