import { createFileRoute } from "@tanstack/react-router";
import { NavandApp } from "@/components/navand-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <NavandApp />;
}
