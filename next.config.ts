import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  return {
    output: 'export',
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    allowedDevOrigins: [
      '**.run.app',
      '**.googleusercontent.com',
      '**.proxy.googlers.com',
      'localhost',
      '127.0.0.1',
      '0.0.0.0',
    ],
    images: {
      unoptimized: true,
    },
  };
}