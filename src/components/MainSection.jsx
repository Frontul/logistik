import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./MainSection.scss";
import Header from "./Header/Header";
import StatsSection from "./StatsSection";
import RunningFox from "./RunningFox";
import FoxSection from "./FoxSection";
import CalculatorModal from "./CalculatorModal";
import LogisticModal from "./LogisticModal";

// --- картинки ---
import autoImg from "../assets/services/auto.jpeg";
import aviaImg from "../assets/services/avia.jpeg";
import seaImg from "../assets/services/sea.jpeg";
import trainImg from "../assets/services/train.jpeg";
import cargoImg from "../assets/services/cargo.jpeg";
import dangerImg from "../assets/services/danger.jpeg";
import oversizeImg from "../assets/services/oversize.jpeg";
import tempImg from "../assets/services/temperature.jpeg";
import customsImg from "../assets/services/customs.jpeg";

const services = [
  { id: "auto", name: "Автоперевезення", img: autoImg },
  { id: "avia", name: "Авіаперевезення", img: aviaImg },
  { id: "sea", name: "Морські перевезення", img: seaImg },
  { id: "train", name: "Залізничні перевезення", img: trainImg },
  { id: "cargo", name: "Збірні вантажі", img: cargoImg },
  { id: "danger", name: "Небезпечні вантажі", img: dangerImg },
  { id: "oversize", name: "Об’ємні негабаритні вантажі", img: oversizeImg },
  { id: "temperature", name: "Перевезення під температурним режимом", img: tempImg },
  { id: "customs", name: "Митне оформлення", img: customsImg },
];

const MainSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isLogisticOpen, setIsLogisticOpen] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const intervalRef = useRef(null);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  // --- функції для слайдера ---
  const nextSlide = useCallback(() => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === services.length - 3 ? 0 : prev + 1));
      setIsFading(false);
    }, 300);
  }, []);

  const prevSlide = useCallback(() => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? services.length - 3 : prev - 1));
      setIsFading(false);
    }, 300);
  }, []);

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(nextSlide, 4000);
  }, [nextSlide]);

  const stopAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // --- автопрокрутка ---
  useEffect(() => {
    startAutoScroll();
    return stopAutoScroll;
  }, [startAutoScroll, stopAutoScroll]);

  // --- показ кнопок при появі секції ---
  useEffect(() => {
    const section = sectionRef.current; // створюємо локальну змінну
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setShowButtons(true);
      },
      { threshold: 0.3 }
    );

    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
  <>
    <Header />
    <section className="main-section" ref={sectionRef}>
      <h2>Наші послуги</h2>

      {/* === СЕКЦІЯ ПОСЛУГ === */}
      <div
        className="services__slider"
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
      >
        <button className="arrow left" onClick={prevSlide}>
          &#10094;
        </button>

        <div
          className={`services__track ${isFading ? "fade" : ""}`}
          style={{
            transform: `translateX(-${currentIndex * (100 / 3)}%)`,
          }}
        >
          {services.map((service, index) => (
            <div
              className="services__item"
              key={index}
              onClick={() => navigate(`/services/${service.id}`)}
            >
              <img src={service.img} alt={service.name} />
              <h3>{service.name}</h3>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    
      <StatsSection />
      <FoxSection />
      <RunningFox mood="serious" />
      {/* === ПРИКЛЕЄНІ КНОПКИ === */}
      <div className={`sticky-buttons ${showButtons ? "visible" : ""}`}>
        <button className="calc-btn" onClick={() => setIsCalcOpen(true)}>
          💰 Розрахувати доставку
        </button>
        <button className="log-btn" onClick={() => setIsLogisticOpen(true)}>
          📦 Для логіста
        </button>
      </div>

      {/* === МОДАЛЬНІ ВІКНА === */}
    <CalculatorModal isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />
    <LogisticModal isOpen={isLogisticOpen} onClose={() => setIsLogisticOpen(false)} />
    </section>
  </>
  );
};

export default MainSection;