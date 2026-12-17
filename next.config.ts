import type { NextConfig } from "next";

// Le panel est entièrement privé : chaque page dépend du compte connecté,
// donc tout est rendu à la demande, sans cache de composants.
const nextConfig: NextConfig = {};

export default nextConfig;
