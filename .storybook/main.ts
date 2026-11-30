import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/angular-vite';

function createLibraryAliases(): Array<{ find: RegExp; replacement: string }> {
  const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const libRoot = path.resolve(workspaceRoot, 'projects/crdx-components');
  const aliases: Array<{ find: RegExp; replacement: string }> = [];

  for (const dirent of fs.readdirSync(libRoot, { withFileTypes: true })) {
    if (!dirent.isDirectory()) continue;
    const ngPkgPath = path.join(libRoot, dirent.name, 'ng-package.json');
    if (!fs.existsSync(ngPkgPath)) continue;

    const ngPkg = JSON.parse(fs.readFileSync(ngPkgPath, 'utf8')) as {
      lib?: { entryFile?: string };
    };
    const entryFile = ngPkg.lib?.entryFile;
    if (!entryFile) continue;

    const escapedName = dirent.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    aliases.push({
      find: new RegExp(`^crdx-components/${escapedName}$`),
      replacement: path.resolve(libRoot, dirent.name, entryFile).replace(/\\/g, '/'),
    });
  }

  aliases.push({
    find: /^crdx-components$/,
    replacement: path.resolve(libRoot, 'src/index.ts').replace(/\\/g, '/'),
  });

  return aliases;
}

const config: StorybookConfig = {
  stories: ['../projects/crdx-components/src/**/*.stories.@(ts|mdx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/angular-vite',
    options: {},
  },
  async viteFinal(viteConfig) {
    const existingAlias = viteConfig.resolve?.alias;
    const libraryAliases = createLibraryAliases();
    const normalizedExisting = Array.isArray(existingAlias)
      ? existingAlias
      : existingAlias
        ? Object.entries(existingAlias).map(([find, replacement]) => ({ find, replacement }))
        : [];

    return {
      ...viteConfig,
      resolve: {
        ...viteConfig.resolve,
        alias: [...libraryAliases, ...normalizedExisting],
      },
    };
  },
};

export default config;
