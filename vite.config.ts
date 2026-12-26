import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "assets/icons/icon-192.png",
        "assets/icons/icon-512.png"
      ],
      manifest: {
        name: "Koi-Arcana",
        short_name: "Koi-Arcana",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#0d090b",
        theme_color: "#0d090b",
        lang: "zh-HK",
        icons: [
          {
            src: "/assets/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any maskable"
          },
          {
            src: "/assets/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable"
          }
        ],
        share_target: {
          action: "/",
          method: "GET",
          params: {
            title: "share_title",
            text: "share_text",
            url: "share_url"
          }
        }
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
        globPatterns: ["**/*.{js,css,html,webp,png,svg}"],
        globIgnores: ["assets/chars/**", "assets/bgs/**"],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/audio\/bgm\//,
            handler: "CacheFirst",
            options: {
              cacheName: "koi-arcana-bgm-v2",
              expiration: {
                maxEntries: 40,
                maxAgeSeconds: 60 * 60 * 24 * 30
              }
            }
          },
          {
            urlPattern: /\/assets\/(chars|bgs|audio|fonts)\//,
            handler: "CacheFirst",
            options: {
              cacheName: "koi-arcana-media",
              expiration: {
                maxEntries: 1600,
                maxAgeSeconds: 60 * 60 * 24 * 30
              }
            }
          }
        ]
      }
    })
  ],
  server: {
    host: "127.0.0.1",
    port: 5173
  },
  preview: {
    host: "127.0.0.1",
    port: 4174
  }
});
