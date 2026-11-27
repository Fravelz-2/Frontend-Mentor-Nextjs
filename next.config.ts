import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hub se abre como http://127.0.0.1:3400 — sin esto Next bloquea el JS de desarrollo
  // y los filtros/client components no hidratan.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
