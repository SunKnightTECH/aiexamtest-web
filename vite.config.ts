import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import * as path from "path";
import Components from "unplugin-vue-components/vite";
import { AntDesignVueResolver } from "unplugin-vue-components/resolvers";
import AutoImport from "unplugin-auto-import/vite";

// https://vitejs.dev/config/
export default defineConfig({
    css: {
        preprocessorOptions: {
            scss: {
                additionalData: '@use "@/assets/css/theme.scss" as *;',
                api: 'modern'
            }
        }
    },
    server: {
        cors: true,
        port: 3190,
        hmr: { overlay: false }
    },
    plugins: [
        vue({
            script: {
                defineModel: true
            }
        }),
        Components({
            resolvers: [
                AntDesignVueResolver({
                    importStyle: false // css in js
                })
            ]
        }),
        AutoImport({
            resolvers: [AntDesignVueResolver()]
        })
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src")
        }
    }
});
