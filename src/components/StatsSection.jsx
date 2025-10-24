import React, { useEffect, useState, useMemo, useRef } from "react";
import "./StatsSection.scss";

const StatsSection = () => {
  const stats = useMemo(() => [
    { number: 98, suffix: "%", label: "Грузів доставлено без затримок" },
    { number: 58901, suffix: "", label: "Оброблених замовлень у 2024 році" },
    { number: 600, suffix: "+", label: "Клієнтів у 8 країнах світу" },
    { number: 20, suffix: "+", label: "Років досвіду у логістиці" },
   ],
  []
);

  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);

  // 🎯 коли секція входить у зону видимості
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 🔢 анімація підрахунку
  useEffect(() => {
    if (!visible) return;

    const duration = 1800; // тривалість 1.8 секунди
    const start = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);

      setCounts(
        stats.map((item) =>
          Math.floor(item.number * progress)
        )
      );

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [stats, visible]);

  return (
    <section className="stats-section" ref={sectionRef}>
      {stats.map((item, index) => (
        <div key={index} className="stat-item">
          <h2>
            {counts[index]}
            {progressDone(counts[index], item.number) ? item.suffix : ""}
          </h2>
          <p>{item.label}</p>
        </div>
      ))}
    </section>
  );
};

// 🧩 допоміжна функція: додає суфікс, коли рахунок завершено
const progressDone = (current, target) => current >= target;

export default StatsSection;
