import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import LoginPage from "../pages/Login/LoginPage";
import RegisterPage from "../pages/Register/RegisterPage";

import ROUTES from "../constants/routes";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import HomePage from "../pages/Home/HomePage";
import CreateSitePage from "../pages/site/CreateSitePage.jsx";
import SiteOverviewPage from "../pages/site/SiteOverviewPage";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to={ROUTES.LOGIN} replace />}
                />
                <Route
                    path={ROUTES.HOME}
                    element={
                        <ProtectedRoute>
                            <HomePage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.DASHBOARD}
                    element={
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path={ROUTES.LOGIN}
                    element={<LoginPage />}
                />

                <Route
                    path={ROUTES.REGISTER}
                    element={<RegisterPage />}
                />
                <Route
                    path="/sites/new"
                    element={
                        <ProtectedRoute>
                            <CreateSitePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/sites/:siteId"
                    element={
                        <ProtectedRoute>
                            <SiteOverviewPage />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;