import type { NextConfig } from "next";

/** Admin Panel (+ local) may embed this app in an iframe. */
const FRAME_ANCESTORS = [
  "'self'",
  "https://admin.wewin.edu.vn",
  "https://*.wewin.edu.vn",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
].join(" ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "same-origin" },
  // Speaking practice records from the microphone; deny it to any embedded origin.
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: `frame-ancestors ${FRAME_ANCESTORS}; base-uri 'self'; object-src 'none'; form-action 'self'`,
  },
];

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-neon", "@neondatabase/serverless"],
  async redirects() {
    // The bank-transfer approval queue now lives in the admin "Hóa đơn thanh toán" tab.
    return [
      { source: "/admin/payments", destination: "/admin?tab=invoices", permanent: true },
      // Public e-invoice page moved; keep old links (wewin.edu.vn menu) working.
      { source: "/dang-ky-goi-dailytalk", destination: "/xuat-hoa-don", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
