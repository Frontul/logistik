import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ServicePage.scss";

const descriptions = {
  auto: "Ми пропонуємо надійні автоперевезення по всій Європі. Власний автопарк, GPS-контроль і швидка доставка.",
  avia: "Авіаперевезення для термінових вантажів. Партнерство з провідними авіакомпаніями.",
  sea: "Морські перевезення — вигідне рішення для великих і негабаритних вантажів.",
  train: "Залізничні перевезення забезпечують стабільність, обсяг і оптимальну вартість.",
  cargo: "Збірні вантажі — це економія на транспортуванні, ідеально підходить для невеликих відправлень.",
  danger: "Ми маємо ліцензію ADR та досвід у транспортуванні небезпечних вантажів.",
  oversize: "Перевозимо об’ємні та негабаритні вантажі з супроводом і всіма дозволами.",
  temperature: "Транспортування під температурним режимом — ідеально для продуктів, ліків та квітів.",
  customs: "Повне митне оформлення вантажів. Знімаємо турботи з клієнта.",
};

const ServicePage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const description = descriptions[serviceId] || "Інформація тимчасово недоступна.";

  return (
    <div className="service-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Назад до послуг
      </button>
      <h1>{description ? description.split(" ")[0] : "Послуга"}</h1>
      <p>{description}</p>
    </div>
  );
};

export default ServicePage;