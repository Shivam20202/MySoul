import { lazy, Suspense } from "react";
import {
  Routes,
  Route,
} from "react-router-dom";


/* =========================================================
   PUBLIC
========================================================= */

import Layout from "./layout/Layout";
import Home from "./pages/Home";


/* =========================================================
   PUBLIC LAZY PAGES
========================================================= */

const ProductDetail = lazy(
  () => import("./pages/ProductDetail")
);

const BlogDetail = lazy(
  () => import("./pages/BlogDetail")
);


/* =========================================================
   ADMIN
========================================================= */

import AdminLogin from "./admin/pages/AdminLogin";
import Dashboard from "./admin/pages/Dashboard";
import HeroBanners from "./admin/pages/HeroBanners";
import HeroEditor from "./admin/pages/HeroEditor";
import HeroSettings from "./admin/pages/HeroSettings";

import AdminLayout from "./admin/layouts/AdminLayout";

import AdminAuthRoute from "./admin/routes/AdminAuthRoute";
import ProtectedAdminRoute from "./admin/routes/ProtectedAdminRoute";


/* =========================================================
   PAGE LOADER
========================================================= */

function PageLoader() {
  return (
    <div
      className="
        flex
        min-h-screen
        items-center
        justify-center
        bg-bg-primary
      "
    >
      <div
        className="
          h-10
          w-10
          animate-spin
          rounded-full
          border-2
          border-accent
          border-t-transparent
        "
      />
    </div>
  );
}


/* =========================================================
   APP
========================================================= */

function App() {
  return (
    <Routes>

      {/* =====================================================
          PUBLIC WEBSITE
          
          IMPORTANT:
          These routes are completely outside
          AdminAuthRoute.
          
          Therefore /api/auth/me will NOT be called
          when visiting the public website.
      ===================================================== */}

      <Route element={<Layout />}>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* PRODUCT */}

        <Route
          path="/store/:slug"
          element={
            <Suspense fallback={<PageLoader />}>
              <ProductDetail />
            </Suspense>
          }
        />


        {/* BLOG */}

        <Route
          path="/blog/:slug"
          element={
            <Suspense fallback={<PageLoader />}>
              <BlogDetail />
            </Suspense>
          }
        />

      </Route>


      {/* =====================================================
          ADMIN AUTH CONTEXT
          
          IMPORTANT:
          There is ONLY ONE AdminAuthRoute.
          
          Only /admin/* uses AdminAuthProvider.
          
          Public website does NOT use it.
      ===================================================== */}

      <Route element={<AdminAuthRoute />}>

        {/* ===================================================
            ADMIN LOGIN
        =================================================== */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />


        {/* ===================================================
            PROTECTED ADMIN
        =================================================== */}

        <Route element={<ProtectedAdminRoute />}>

          <Route element={<AdminLayout />}>

            {/* ===============================================
                DASHBOARD
            =============================================== */}

            <Route
              path="/admin"
              element={<Dashboard />}
            />


            {/* ===============================================
                HERO BANNERS
            =============================================== */}

            <Route
              path="/admin/hero"
              element={<HeroBanners />}
            />


            {/* ===============================================
                HERO EDITOR
            =============================================== */}

            <Route
              path="/admin/hero/:id"
              element={<HeroEditor />}
            />


            {/* ===============================================
                HERO SETTINGS
            =============================================== */}

            <Route
              path="/admin/hero/settings"
              element={<HeroSettings />}
            />

          </Route>

        </Route>

      </Route>

    </Routes>
  );
}


export default App;