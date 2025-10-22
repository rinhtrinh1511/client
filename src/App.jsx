import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import DailyStatistics from "./component/DailyStatistics";
import Footer from "./component/Footer";
import Header from "./component/Header";
import ShowPoint from "./component/ShowPoint";
import ProcedureStatistics from "./component/statiscal";
import About from "./pages/About";
import Contact from "./pages/Contact";
import DetailPage from "./pages/DetailPage";
import Home from "./pages/Home";
import Login from "./pages/Login";
import PrivacyPolicy from "./pages/polyci";
import UserProfilePage from "./pages/profile";
import Services from "./pages/Services";
import Sitemap from "./pages/sitemap";
import Statistical from "./pages/Statistical";
import TermsOfService from "./pages/Terms";
import ProtectedRoute from "./utils/checkAuth";
import ScrollToTop from "./utils/scroll";
import StatisticsTabs from "./component/4";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* //<FloatingContactButton /> */}
        <Header />
        <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/signin" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/statistical" element={<Statistical />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/sitemap" element={<Sitemap />} />
            <Route path="/privacypolicy" element={<PrivacyPolicy />} />
            <Route path="/2" element={<ProcedureStatistics />} />
            <Route path="/3" element={<StatisticsTabs />} />
            <Route
              path="/point"
              element={
                <ProtectedRoute>
                  <ShowPoint />
                </ProtectedRoute>
              }
            />
            <Route
              path="statistical/:id/score"
              element={
                <ProtectedRoute>
                  <DailyStatistics />
                </ProtectedRoute>
              }
            />
            <Route
              path="statistical/:id"
              element={
                <ProtectedRoute>
                  <DetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <UserProfilePage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
