import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

// The App component lives in the extensionless file `ibge-react-webservice`
// at the repository root. Vite infers the language from the file extension,
// so this plugin compiles that one file as JSX before Vite processes it.
const appFile = /[\\/]ibge-react-webservice$/;

function extensionlessJsx() {
  return {
    name: 'extensionless-jsx',
    enforce: 'pre',
    async transform(code, id) {
      if (!appFile.test(id)) return null;
      const result = await transformWithOxc(code, id, {
        lang: 'jsx',
        jsx: { runtime: 'automatic' },
      });
      return { code: result.code, map: result.map };
    },
  };
}

export default defineConfig({
  plugins: [extensionlessJsx(), react()],
});
