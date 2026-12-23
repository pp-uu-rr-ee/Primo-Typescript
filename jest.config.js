/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  roots: ["<rootDir>/tests"],
  transform: {
    // Tests live outside "src", so widen rootDir for the test run only.
    "^.+\\.ts$": [
      "ts-jest",
      {
        tsconfig: {
          rootDir: ".",
          target: "ES2022",
          module: "commonjs",
          types: ["node", "jest"],
          strict: true,
          esModuleInterop: true,
        },
      },
    ],
  },
  collectCoverageFrom: ["<rootDir>/src/merge.ts"],
};
