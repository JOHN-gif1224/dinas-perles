import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Config Vite standard : le plugin react active le JSX + le Fast Refresh
// (rechargement à chaud sans perdre l'état des composants pendant le dev).
export default defineConfig({
  plugins: [react()],
});
