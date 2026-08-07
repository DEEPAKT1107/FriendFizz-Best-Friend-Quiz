import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
const Home = lazy(() => import("../pages/Home/Home")),
  CreateQuiz = lazy(() => import("../pages/CreateQuiz/CreateQuiz")),
  Quiz = lazy(() => import("../pages/Quiz/Quiz")),
  Result = lazy(() => import("../pages/Result/Result")),
  Dashboard = lazy(() => import("../pages/Dashboard/Dashboard")),
  About = lazy(() => import("../pages/About/About")),
  NotFound = lazy(() => import("../pages/NotFound/NotFound"));
export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="create" element={<CreateQuiz />} />
        <Route path="create/:id" element={<CreateQuiz />} />
        <Route path="quiz/:id" element={<Quiz />} />
        <Route path="result/:id" element={<Result />} />
        <Route path="result/:id/:attemptId" element={<Result />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
