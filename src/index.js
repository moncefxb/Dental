import { onRequestGet as healthGet } from "../health.js";

import {
  onRequestPost,
  onRequestGet
} from "../functions/api/appointments.js";

import {
  adminLogin,
  adminSession,
  adminLogout,
  adminListAppointments,
  adminDeleteAppointment
} from "../functions/api/admin.js";

import { adminSetStatus } from "../functions/api/manage.js";
import { adminChangePassword } from "../functions/api/auth.js";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function methodNotAllowed(allowed) {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: {
      "Allow": allowed,
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    try {
      // Operational health check
      if (path === "/api/health") {
        return method === "GET"
          ? healthGet({ request, env, ctx })
          : methodNotAllowed("GET");
      }

      // Public appointment requests
      if (path === "/api/appointments") {
        if (method === "POST") {
          return onRequestPost({ request, env, ctx });
        }

        if (method === "GET") {
          return onRequestGet({ request, env, ctx });
        }

        return methodNotAllowed("GET, POST");
      }

      // SEO: generated from the request origin so it is correct on any domain
      if (path === "/robots.txt" && method === "GET") {
        const isDemoHost = url.hostname.endsWith(".workers.dev");
        const sitemapLine = isDemoHost ? "" : `\nSitemap: ${url.origin}/sitemap.xml`;
        return new Response(`User-agent: *\nDisallow: /admin\nDisallow: /api/\nDisallow: /manage.html${sitemapLine}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      }
      if (path === "/sitemap.xml" && method === "GET") {
        // Demo workers.dev hosts are intentionally omitted from the search sitemap.
        const isDemoHost = url.hostname.endsWith(".workers.dev");
        const pages = isDemoHost ? [] : ["/", "/services.html", "/team.html", "/studio.html", "/contact.html"];
        return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${url.origin}${p}</loc></url>`).join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      }

      // Admin authentication
      if (path === "/api/admin/login") {
        return method === "POST"
          ? adminLogin({ request, env })
          : methodNotAllowed("POST");
      }

      if (path === "/api/admin/session") {
        return method === "GET"
          ? adminSession({ request, env })
          : methodNotAllowed("GET");
      }

      if (path === "/api/admin/logout") {
        return method === "POST"
          ? adminLogout({ request, env })
          : methodNotAllowed("POST");
      }

      // Admin appointments
      if (path === "/api/admin/appointments") {
        return method === "GET"
          ? adminListAppointments({ request, env })
          : methodNotAllowed("GET");
      }

      // Admin request status changes
      if (path === "/api/admin/appointments/status") return method === "POST" ? adminSetStatus({ request, env, ctx }) : methodNotAllowed("POST");
      if (path === "/api/admin/appointments/delete") return method === "POST" ? adminDeleteAppointment({ request, env }) : methodNotAllowed("POST");

      // Admin password management
      if (path === "/api/admin/password") return method === "POST" ? adminChangePassword({ request, env }) : methodNotAllowed("POST");

      // Retired patient self-service scheduling page (requests are handled by staff).
      if (path === "/manage.html" || path === "/manage") {
        return new Response("Not Found", { status: 404 });
      }

      // Admin dashboard
      if (path === "/admin" || path === "/admin/") {
        return env.ASSETS.fetch(
          new Request(new URL("/admin.html", request.url), request)
        );
      }

      // Unknown API route
      if (path.startsWith("/api/")) {
        return json({
          ok: false,
          error: "not_found"
        }, 404);
      }

      // Static website assets
      return env.ASSETS.fetch(request);

    } catch (error) {
      console.error("Worker error:", error);

      return json({
        ok: false,
        error: "internal_server_error"
      }, 500);
    }
  }
};
