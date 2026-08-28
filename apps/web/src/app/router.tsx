import { createBrowserRouter } from "react-router-dom";

import LandingPage from "@/features/landing/LandingPage";
import ChatPage from "@/features/chat/pages/ChatPage";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import DestinationsPage from "@/features/destinations/pages/DestinationsPage";
import TripDetailsPage from "@/features/trip/pages/TripDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },

  // AI Travel Planner
  {
    path: "/ai",
    element: <ChatPage />,
  },

  // Chat page
  {
    path: "/chat",
    element: <ChatPage />,
  },

  {
    path: "/dashboard",
    element: <DashboardPage />,
  },

  {
    path: "/destinations",
    element: <DestinationsPage />,
  },

  // Dynamic trip route
  // Works for Goa, Mumbai, Kerala, Rajasthan, Ladakh, etc.
  {
    path: "/trip/:destination",
    element: <TripDetailsPage />,
  },
]);