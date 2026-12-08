import {defineConfig} from "vite";

export default defineConfig({

    server: {
        proxy: {
            "/api": {
                target: "http://127.0.0.1:7070",
                changeOrigin: true
            },
            "/media": {
                target: "http://127.0.0.1:8081",
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/media/, "")
            }
        }
    }


});