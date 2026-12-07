import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: false,
    include: ['tests/unit/**/*.test.js', 'tests/integration/**/*.test.js'],
    clearMocks: true,
    restoreMocks: true,
    testTimeout: 5000,
    hookTimeout: 10000,
  },
});
