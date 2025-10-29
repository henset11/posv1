import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/css/app.css", "resources/js/app.jsx"],
            refresh: true,
        }),
        tailwindcss(),
    ],
    optimizeDeps: {
        exclude: ["react-loading-skeleton"], // 🚫 cegah Vite prebundle skeleton
    },
    build: {
        commonjsOptions: {
            include: [/react-loading-skeleton/, /node_modules/], // pastikan skeleton diikutkan
        },
    },
});
