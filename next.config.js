/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  experimental: {
    adapterPath: require.resolve("./debug-adapter.mjs"),
  },
};

module.exports = nextConfig;
