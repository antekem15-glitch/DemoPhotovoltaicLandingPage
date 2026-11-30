import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function inlineCssPlugin(): Plugin {
  return {
    name: 'inline-build-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') {
        return;
      }
      let html = htmlAsset.source;
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName.endsWith('.css') && chunk.type === 'asset' && typeof chunk.source === 'string') {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRegex = new RegExp(`<link[^>]+href=["']/?${escaped}["'][^>]*>`, 'i');
          html = html.replace(linkRegex, `<style>${chunk.source}</style>`);
          delete bundle[fileName];
        }
      }
      htmlAsset.source = html;
    }
  };
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    inlineCssPlugin()
  ],
  build: {
    target: 'es2022',
    cssCodeSplit: false
  }
})
