import React, { useState, useEffect } from "react";
import Navbar from "../../NavbarRegistered/NavbarRegistered";
import "./RegUserHomePage.css";
import Categories from "../../Catoegories/Categories";
import Video from "../../ProcessLine/Video";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import KeyFeatures from "../../KeyFeatures/KeyFeatures";
import FooterNew from "../../Footer/FooterNew";

function RegUserHomePage() {
  const [userData, setUserData] = useState(null); // Holds fetched user data
  const [userRole, setUserRole] = useState("Farmer"); // Example default role

  useEffect(() => {
    let url = "";

    switch (userRole) {
      case "Farmer":
        url = "http://localhost:8070/farmer/userdata";
        break;
      case "Seller":
        url = "http://localhost:8070/seller/userdata";
        break;
      default:
        console.error("Invalid user role");
        return;
    }

    fetch(url, {
      method: "POST",
      crossDomain: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        token: window.localStorage.getItem("token"),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.data === "token expired") {
          alert("Token expired, please log in again.");
          window.localStorage.clear();
          window.location.href = "./login";
        } else {
          setUserData(data.data); // Set the fetched user data
        }
      })
      .catch((err) => {
        console.error("Error fetching user data:", err);
      });
  }, [userRole]);

  return (
    <div>
      <Navbar />
      <img
        src="https://plantura.garden/uk/wp-content/uploads/sites/2/2022/04/corn-cob.jpg"
        alt=""
        className="crop"
      />
      

      <div className="profile-container">
        <a className="profile" href="/regfarmer">
          <img
            src="https://thumbs.dreamstime.com/b/cheerful-farmer-organic-vegetables-garden-76739182.jpg"
            alt="Farmer"
            className="profile-img"
          />
          <p className="section-name">Farmer Section</p>
        </a>

      </div>



      <div className="welcome-text">
        <span className="welcome">Welcome to</span>{" "}
        <span className="cropxchange">CropXchange!</span>
      </div>
      <div className="main-paragraph">
        <p>
          Welcome to CropXchange, your digital marketplace for a bounty of
          fresh, locally-sourced fruits and vegetables. Our user-friendly
          platform ensures a hassle-free experience, allowing you to explore,
          connect, and purchase with confidence. From farm to table, CropXchange
          is committed to fostering community, supporting local agriculture, and
          delivering a harvest of quality right to your doorstep.
        </p>
      </div>

      <Categories />

      <div className="how-it-works">
        <span className="welcome">How It</span>{" "}
        <span className="cropxchange">Works</span>
      </div>
      <div className="how-it-works-paragraph">
        <p>
          Welcome to CropXchange, your digital marketplace for a bounty of
          fresh, locally-sourced fruits and vegetables. Our user-friendly
          platform ensures a hassle-free experience, allowing you to explore,
          connect, and purchase with confidence. From farm to table, CropXchange
          is committed to fostering community, supporting local agriculture, and
          delivering a harvest of quality right to your doorstep.
        </p>
      </div>

      <div className="video-container">
        <Video />
      </div>

      <div className="our-solution">
        <span className="welcome">Our</span>{" "}
        <span className="cropxchange">Solution</span>
      </div>
      <div className="how-it-works-paragraph">
        <p>
          CropXchange is a digital B2B market solution that brings together
          Farmers and Industrial Buyers. Agri Marketplace does not buy or sell
          crops and is not a broker. Instead, we offer you the ability to
          effortlessly market your crop via our platform.
        </p>
      </div>

      <div className="all">
        <img
          src={process.env.PUBLIC_URL + "/Homepage/all.png"}
          alt=""
          className="all-image"
        />
      </div>

      <div className="our-solution">
        <span className="welcome">Key</span>{" "}
        <span className="cropxchange">Features</span>
      </div>
      <div className="how-it-works-paragraph">
        <p>
          Discover how CropXchange Marketplace can benefit you and all other
          food supply chain actors.
        </p>
      </div>

      <KeyFeatures />

      <FooterNew />
    </div>
  );
}

export default RegUserHomePage;
