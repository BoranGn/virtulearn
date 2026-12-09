import { defineConfig } from "vite";

export default defineConfig({
    server: {
        proxy: {
            "/api": {
                target: "http://10.34.64.81:7070",
                changeOrigin: true
            },
            "/virtulearn-media": {
                target: "http://10.34.64.81:9090",
                changeOrigin: true
            },
            "/previews": {
                target: "http://10.34.64.81:9090",
                changeOrigin: true
            }
        }
    }
});