import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['**/*.{test,spec}.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      reportsDirectory: 'coverage',
      include: ['**/*.ts'],
      exclude: [
        'node_modules/**',
        'coverage/**',
        'dist/**',
        '01_Timing_Our_Code/**',
        '02_Problem_Solving_Approach/**',
        '05_Recursion/callstack_example.ts',
        '07_Challenges_2/objFormat.ts',
        'vitest.config.ts',
      ],
      thresholds: {
        lines: 90,
        statements: 90,
      },
    },
  },
});
