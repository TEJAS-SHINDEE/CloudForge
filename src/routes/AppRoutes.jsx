import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Architecture from "../pages/Architecture";
import Infrastructure from "../pages/Infrastructure";
import Pipeline from "../pages/Pipeline";
import Kubernetes from "../pages/Kubernetes";
import Monitoring from "../pages/Monitoring";
import Documentation from "../pages/Documentaion";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/architecture" element={<Architecture />} />
        <Route path="/infrastructure" element={<Infrastructure />} />
        <Route path="/pipeline" element={<Pipeline />} />
        <Route path="/kubernetes" element={<Kubernetes />} />
        <Route path="/monitoring" element={<Monitoring />} />
        <Route path="/documentation" element={<Documentation />} />
      </Route>
    </Routes>
  );
}