import { createBrowserRouter } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";

import LandingPage from "@/features/landing/LandingPage";
import DestinationsPage from "@/features/destinations/pages/DestinationsPage";

import LoginPage from "@/features/auth/pages/LoginPage";
import SignupPage from "@/features/auth/pages/SignupPage";

import ProtectedRoute from "@/features/auth/components/ProtectedRoute";

import ProfilePage from "@/features/profile/pages/ProfilePage";
import TravelDNAOnboardingPage from "@/features/profile/pages/TravelDNAOnboardingPage";

import ChatPage from "@/features/chat/pages/ChatPage";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import TripDetailsPage from "@/features/trip/pages/TripDetailsPage";
import SplitPage from "@/features/split/pages/SplitPage";

export const router = createBrowserRouter([
  /* =========================
     AUTH
  ========================= */

  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/signup",
    element: <SignupPage />,
  },

  /* =========================
     TRAVEL PREFERENCES
  ========================= */

  {
    path: "/travel-dna",
    element: (
      <ProtectedRoute>
        <TravelDNAOnboardingPage />
      </ProtectedRoute>
    ),
  },

  /* =========================
     MAIN APPLICATION
  ========================= */

  {
    element: <MainLayout />,

    children: [
      {
        path: "/",
        element: <LandingPage />,
      },

      {
        path: "/destinations",
        element: <DestinationsPage />,
      },

      {
        path: "/chat",
        element: (
          <ProtectedRoute>
            <ChatPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "/split",
        element: (
          <ProtectedRoute>
            <SplitPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "/profile",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },

      {
        path: "/trip/:destination",
        element: (
          <ProtectedRoute>
            <TripDetailsPage />
          </ProtectedRoute>
        ),
      },
    ],
  },

  /* =========================
     FALLBACK
  ========================= */

  {
    path: "*",
    element: <LandingPage />,
  },
]);