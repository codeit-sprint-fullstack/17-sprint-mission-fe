const nextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  experimental: { workerThreads: true, cpus: 2 },
};
export default nextConfig;
