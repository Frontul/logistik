import React from "react";
import foxLogo from "../assets/services/fox1.png";
import "./RunningFox.scss";

const RunningFox = ({ theme = "happy" }) => {
  return (
    <div className={`running-fox-container ${theme}`}>
      <div className="running-fox">
        <img
          src={foxLogo}
          alt="Fox Logo"
          className="running-fox__image"
        />
      </div>
    </div>
  );
};

export default RunningFox;
