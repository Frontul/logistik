import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainSection from "./components/MainSection";
import ServicePage from "./components/ServicePage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainSection />} />
        <Route path="/services/:serviceId" element={<ServicePage />} />
      </Routes>
    </Router>
  );
};

export default App;
