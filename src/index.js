export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response("OK", {
        status: 200,
        headers: { "content-type": "text/plain; charset=UTF-8" },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
