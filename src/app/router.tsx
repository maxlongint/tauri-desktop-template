import { createBrowserRouter } from "react-router";
import { AppShell } from "@/components/app-shell";
import { HomePage } from "@/features/home/home-page";
import { SettingsPage } from "@/features/settings/settings-page";

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/settings", element: <SettingsPage /> },
    ],
  },
]);
