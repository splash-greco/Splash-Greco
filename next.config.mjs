/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/ads.txt",
        destination: "https://srv.adstxtmanager.com/19390/splash-greco.it",
        permanent: true, // HTTP 308 Permanent Redirect
      },
    ];
  },
};

export default nextConfig;
