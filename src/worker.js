// Jess's site is static (public/). This small worker only passes the offer page
// through, so it lives at /options on the same address as the site.
// /options/*  -> jess-offer worker (prefix removed)
// /api/*      -> jess-offer worker (the offer page saves answers and photos here)
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/options') return Response.redirect(url.origin + '/options/' + url.search, 301);
    if (url.pathname.startsWith('/options/') || url.pathname.startsWith('/api/')) {
      const to = new URL(req.url);
      if (to.pathname.startsWith('/options/')) to.pathname = to.pathname.slice(8);
      return env.OFFER.fetch(new Request(to, req));
    }
    return env.ASSETS.fetch(req);
  }
};
