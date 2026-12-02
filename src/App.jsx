import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollManager from "./components/ScrollManager.jsx";

import Home from "./pages/Home.jsx";
const Rules = lazy(() => import("./pages/Rules.jsx"));
const Register = lazy(() => import("./pages/Register.jsx"));
const Team = lazy(() => import("./pages/Team.jsx"));
const Judges = lazy(() => import("./pages/Judges.jsx"));
const Challenges = lazy(() => import("./pages/Challenges.jsx"));
const Leaderboard = lazy(() => import("./pages/Leaderboard.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  const location = useLocation();
  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollManager />
      <Navbar />
      <main id="main" className="main">
        <Suspense fallback={<div className="route-loading" aria-hidden />}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/rules" element={<Rules />} />
                <Route path="/register" element={<Register />} />
                <Route path="/team" element={<Team />} />
                <Route path="/judges" element={<Judges />} />
                <Route path="/challenges" element={<Challenges />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
