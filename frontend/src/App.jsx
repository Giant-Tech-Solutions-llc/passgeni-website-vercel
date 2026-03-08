// App.js
import React, { Suspense, lazy } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import ScrollToTop from "./components/Scroller/ScrollToTop";
import WaveLoader from "./components/WaveLoader/WaveLoader";
import MainLayout from "./layouts/MainLayout";
import "./styles/toast.scss";

// Lazy load pages
const HomePage = lazy(() => import("./pages/HomePage/HomePage"));
const RandomPage = lazy(() => import("./pages/RandomPage/RandomPage"));
const TermsPage = lazy(() => import("./pages/TermsPage/TermsPage"));
const ErrorPage = lazy(() => import("./pages/ErrorPage/ErrorPage"));
const BlogList = lazy(() => import("./components/BlogList/BlogList"));

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<WaveLoader />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="random-password" element={<RandomPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="blogs" element={<BlogList />} />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
