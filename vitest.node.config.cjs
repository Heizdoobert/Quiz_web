if (typeof Iterator === 'undefined') {
  globalThis.Iterator = class Iterator {};
}

const path = require('node:path');

module.exports = {
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
      '@heizdoobert/quickquiz-sdk/client': path.resolve(__dirname, './sdk/src/client/index.ts'),
      '@heizdoobert/quickquiz-sdk/server': path.resolve(__dirname, './sdk/src/server/index.ts'),
      '@heizdoobert/quickquiz-sdk': path.resolve(__dirname, './sdk/src/index.ts'),
      '@heizdoobert/quickquiz-ui': path.resolve(__dirname, './packages/ui/src/index.ts'),
      '@quizweb/sdk-core': path.resolve(__dirname, './sdk/shared_modules/src/index.ts'),
      'server-only': path.resolve(__dirname, './tests/mocks/server-only.ts'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup-env.ts'],
    pool: 'forks',
    exclude: ['**/node_modules/**', '**/dist/**', '**/.git/**', '.claude/**', '.worktrees/**', '.agents/**', 'e2e/**', '**/gameops-sentinel/**', '**/.venv/**', '**/venv/**'],

    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'html'],
      include: ['app/**', 'lib/**', 'hooks/**', 'components/**'],
      exclude: ['**/*.d.ts', '**/__tests__/**', '**/*.test.*', '.claude/**', '.worktrees/**'],
    },
    maxWorkers: 1,
  },
};
