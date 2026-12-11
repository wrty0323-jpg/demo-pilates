import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Windows에서도 타입 검사와 사전 렌더링을 별도 프로세스 없이 수행합니다.
  experimental: process.platform === "win32"
    ? { workerThreads: true, useTypeScriptCli: false, cpus: 2 }
    : {},
};

export default config;
