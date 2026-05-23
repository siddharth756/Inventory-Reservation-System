/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'node',
  transform: {}, // disable babel/cjs transforms; run native ESM
};

export default config;