/** @type {import('next').NextConfig} */
module.exports = {
  output: 'standalone',
  // A multi-part page extension: route handlers named route.worker.ts
  pageExtensions: ['worker.ts', 'ts', 'tsx'],
};
