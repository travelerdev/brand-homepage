import { Routes, Route } from "react-router";

import FadeInWrapper from "./components/FadeInWrapper";
import HomePage from "./pages/HomePage";
import SupportPage from "./pages/SupportPage";

export default function App() {
  return (
    <FadeInWrapper>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/support" element={<SupportPage />} />
      </Routes>
    </FadeInWrapper>
  );
}
