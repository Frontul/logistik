import React from "react";
import foxVideo from "../assets/animations/fox.mp4";
import "./FoxSection.scss";

const FoxSection = () => {
  return (
    <section className="fox-section">
      <div className="fox-section__video">
        <video
          src={foxVideo}
          autoPlay
          loop
          muted
          playsInline
          className="fox-video"
        />
      </div>

      <div className="fox-section__text">
        <h2>Ми на вашому боці в усьому логістичному шляху</h2>
        <p>
          Від митного оформлення до доставки “під двері” —  
          ми беремо відповідальність за кожен етап перевезення.  
          Ваш бізнес зосереджується на головному,  
          поки наш лис дбає про решту.
        </p>
        <button className="fox-btn">📦 Отримати пропозицію</button>
      </div>
    </section>
  );
};

export default FoxSection;
