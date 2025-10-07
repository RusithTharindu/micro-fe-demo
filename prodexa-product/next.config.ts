const NextFederationPlugin = require("@module-federation/nextjs-mf");

process.env.NEXT_PRIVATE_LOCAL_WEBPACK = "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config: any, { isServer }: { isServer: boolean }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "product",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./Navbar": "./components/Navbar/index.tsx",
          "./Footer": "./components/Footer/index.tsx",
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          "react-dom": { singleton: true, requiredVersion: false },
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
