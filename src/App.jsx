import { useState, lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import AuthModal from "./components/auth/Auth";
import ScrollManager from "./components/common/ScrollManager";
import ProtectedRoute from "./utils/ProtectedRoute";
import PageLoader from "./components/common/loadingspinner/PageLoader.jsx";
import "./index.css";

const Home = lazy(() => import("./page/home/Home"));
const Dashboard = lazy(() => import("./page/dashboard/Dashboard"));
const PrivacyPolicy = lazy(() => import("./page/privacypolicy/PrivacyPolicy"));
const Documentation = lazy(() => import("./page/documentation/Documentation"));
const Verification = lazy(() => import("./page/verification/Verification"));
const NotFound = lazy(() => import("./page/notfound/NotFound"));
const ResetPassword = lazy(() => import("./components/auth/ResetPassword.jsx"));
const Release = lazy(() => import("./page/release/Release.jsx"));
const CreateLogo = lazy(() => import("./page/createlogo/CreateLogo.jsx"));
const UserSettings = lazy(() => import("./components/usersettings/UserSettings.jsx"));

function App() {
  const [authModal, setAuthModal] = useState(false);
  const [redirectAfterLogin, setRedirectAfterLogin] = useState("/dashboard");
  const openCloseAuthModal = (redirectPath = "/dashboard") => {
    setRedirectAfterLogin(redirectPath);
    setAuthModal(!authModal);
  };
  return (
    <div className="app-container">
      <ScrollManager />
      <Header openAuthModal={openCloseAuthModal} />
      <div className="content-wrapper">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route
              path="/"
              element={<Home openAuthModal={openCloseAuthModal} />}
            />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/docs" element={<Documentation />} />
            <Route path="/verify" element={<Verification />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/release" element={<Release />} />
            <Route
              path="/createlogo"
              element={<CreateLogo openAuthModal={openCloseAuthModal} />}
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute adminOnly={false}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute adminOnly={false}>
                  <UserSettings />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <AuthModal
        isOpen={authModal}
        onClose={openCloseAuthModal}
        redirectAfterLogin={redirectAfterLogin}
      />{" "}
    </div>
  );
}

export default App;
