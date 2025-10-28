import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// Get repository name from environment variable or use default
// For GitHub Pages, the base path should be /repository-name/
const getBasePath = () => {
  // Check process.env for CI/CD environments (GitHub Actions)
  if (process.env.GITHUB_PAGES === 'true' && process.env.GITHUB_REPOSITORY) {
    const repoName = process.env.GITHUB_REPOSITORY.split('/')[1] || 'free-react-tailwind-admin-dashboard-main';
    return `/${repoName}/`;
  }

  // Default to root for local development
  return '/';
};

// https://vite.dev/config/
export default defineConfig({
  base: getBasePath(),
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        // This will transform your SVG to a React component
        exportType: "named",
        namedExport: "ReactComponent",
      },
    }),
  ],
});
