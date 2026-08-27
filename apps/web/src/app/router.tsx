import { createBrowserRouter } from "react-router-dom";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import LandingPage from "@/features/landing/LandingPage";
import ChatPage from "@/features/chat/pages/ChatPage";
import DestinationsPage from "@/features/destinations/pages/DestinationsPage";
import TripDetailsPage from "@/features/trip/pages/TripDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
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
  {
  path: "/trip/goa",
  element: <TripDetailsPage />,
  },
]);