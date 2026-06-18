/**
 * voice-ai-chat — wrapper that surfaces the existing Swagger API docs at the
 * site root. GET / redirects to /api/docs; everything else is delegated to the
 * original worker (api.js) unchanged.
 */
import api from "./api.js";

type Handler = { fetch: (req: Request, env: unknown, ctx: unknown) => Promise<Response> };

export default {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/") {
      return Response.redirect(url.origin + "/api/docs", 302);
    }
    return (api as Handler).fetch(request, env, ctx);
  },
};
