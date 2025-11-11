import React, { useState, useContext } from "react";
import { LanguageContext } from '../../contexts/LanguageContext'; // Import context for language
import translations from '../../translations/Translations'; // Import translations
import "./Navbar.css";

function Navbar({ scrollToWelcome, minimal = false }) {
  const { language, toggleLanguage } = useContext(LanguageContext); // Get language context
  const [showLanguages, setShowLanguages] = useState(false);

  const handleLanguageChange = (newLanguage) => {
    toggleLanguage(newLanguage); // Update the language
    setShowLanguages(false); // Close language dropdown
  };

  const text = translations[language].navbar; // Fetch translations for current language

  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          <img
            src={process.env.PUBLIC_URL + "/Navbar/logohari.png"}
            alt="Logo"
            className="navbar-icon"
          />
        </a>
        

        {!minimal && (
          <>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="home1">
                  <a className="nav-link active" aria-current="page" href="/">
                    {text.home}
                  </a>
                </li>

                <li className="about1">
                  <button
                    className="nav-link"
                    onClick={scrollToWelcome}
                    style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}
                  >
                    <b>{text.about}</b>
                  </button>
                </li>
              </ul>

              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="login" href="/login">
                    {text.login}
                  </a>
                </li>
              </ul>

              {/* Dropdown for Translate */}
              
            
            </div>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;