import type { NextConfig } from "next";
import NextFederationPlugin from "@module-federation/nextjs-mf";

const remotes = (isServer: boolean) => ({
  // Configura aquí tus microfrontends remotos
  remoteApp: `remoteApp@${process.env.NEXT_PUBLIC_REMOTE_APP_URL || "http://localhost:3001"}/_next/static/${isServer ? "ssr" : "chunks"}/remoteEntry.js`,
});

const nextConfig: NextConfig = {
  webpack(config, options) {
    const { isServer } = options;

    config.plugins.push(
      new NextFederationPlugin({
        name: "host",
        filename: "static/chunks/remoteEntry.js",
        remotes: remotes(isServer),
        shared: {
          react: {
            singleton: true,
            eager: true,
            requiredVersion: false,
          },
          "react-dom": {
            singleton: true,
            eager: true,
            requiredVersion: false,
          },
          "next/router": {
            singleton: true,
            eager: true,
            requiredVersion: false,
          },
          "next/link": {
            singleton: true,
            eager: true,
            requiredVersion: false,
          },
        },
      }),
    );

    return config;
  },
};

export default nextConfig;
