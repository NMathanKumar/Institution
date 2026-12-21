/**
 * Jest configuration for unit tests (jsdom).
 * This file uses the .cjs extension because package.json sets "type": "module".
 */

// Path aliases, kept in line with vite.config.ts and tsconfig.json.
const ALIASES = [
  'constants',
  'components',
  'context',
  'hooks',
  'styles',
  'assets',
  'services',
  'routes',
  'pages',
  'utils',
  'layouts',
  'types',
];

const moduleNameMapper = {
  // Stylesheets and images are handled by Vite; tests get a placeholder.
  '\\.(css|less|scss|sass)$': '<rootDir>/tests/jest/fileMock.cjs',
  '\\.(png|jpe?g|gif|svg|webp|ico)$': '<rootDir>/tests/jest/fileMock.cjs',
};
for (const alias of ALIASES) {
  moduleNameMapper[`^@${alias}$`] = `<rootDir>/src/${alias}`;
  moduleNameMapper[`^@${alias}/(.*)$`] = `<rootDir>/src/${alias}/$1`;
}

// Babel config is inline so Vite never picks up a project-level babel.config file.
const babelOptions = {
  babelrc: false,
  configFile: false,
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
    '@babel/preset-typescript',
  ],
};

/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.ts', '**/*.test.tsx'],
  testPathIgnorePatterns: ['/node_modules/'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  transform: {
    '^.+\\.[cm]?[jt]sx?$': ['babel-jest', babelOptions],
  },
  moduleNameMapper,
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.test.{ts,tsx}', '!src/**/*.d.ts'],
  coverageProvider: 'v8',
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'json', 'html', 'lcov'],
};
