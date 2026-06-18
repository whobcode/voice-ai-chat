declare module "./api.js" { const h: { fetch: (req: Request, env: unknown, ctx: unknown) => Promise<Response> }; export default h; }
