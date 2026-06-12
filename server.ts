import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  component: () => <div className="p-8"><h1>Admin</h1></div>,
});
