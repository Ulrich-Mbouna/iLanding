import {defineConfig} from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        tailwindcss()
    ],
    optimizeDeps: {
        include: [
            "uikit/dist/js/uikit.min.js",
            "uikit/dist/js/uikit-icons.min.js",
        ]
    }
})