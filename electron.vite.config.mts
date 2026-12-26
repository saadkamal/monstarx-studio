import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'electron-vite'
import type { Plugin } from 'vite'

const alias = { '@shared': resolve(import.meta.dirname, 'src/shared') }

/**
 * The interface may load only its own files and talk to no server at all:
 * every request goes through the app core. The policy is added to release
 * builds only, because the development server needs inline scripts and a
 * WebSocket for hot reloading.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
].join('; ')

function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY },
        injectTo: 'head-prepend',
      },
    ],
  }
}

export default defineConfig({
  main: {
    resolve: { alias },
    build: {
      rollupOptions: {
        input: {
          index: resolve(import.meta.dirname, 'src/main/index.ts'),
          // The agent runs in a process of its own.
          agent: resolve(import.meta.dirname, 'src/main/agent/process.ts'),
        },
      },
    },
  },
  preload: {
    resolve: { alias },
    build: {
      // A sandboxed preload script must be a single CommonJS file.
      rollupOptions: { output: { format: 'cjs', entryFileNames: 'index.js' } },
    },
  },
  renderer: {
    resolve: { alias: { ...alias, '@': resolve(import.meta.dirname, 'src/renderer/src') } },
    plugins: [react(), tailwindcss(), contentSecurityPolicy()],
    // pdf.js character maps, bundled for reading PDFs in Chinese, Japanese and Korean.
    assetsInclude: ['**/*.bcmap'],
  },
})
