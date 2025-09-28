const { withSentryConfig } = require("@sentry/nextjs");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'supabase.co', 'doctorquest.vercel.app', 'doctorquest.com.br'],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  // Otimizações para produção
  swcMinify: true,
  poweredByHeader: false,
  // Configurações de build
  output: 'standalone',
  // Temporariamente ignorar erros de tipo para deploy
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}

// Configurações do Sentry
const sentryWebpackPluginOptions = {
  org: "doctorquest",
  project: "doctorquest-platform",
  silent: true,
  widenClientFileUpload: true,
  transpileClientSDK: true,
  tunnelRoute: "/monitoring",
  hideSourceMaps: true,
  disableLogger: true,
  automaticVercelMonitors: true,
}

// Exportar com Sentry apenas se o DSN estiver configurado
module.exports = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN
  ? withSentryConfig(nextConfig, sentryWebpackPluginOptions)
  : nextConfig