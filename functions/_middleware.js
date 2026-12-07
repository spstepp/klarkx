export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.klarkx.com") {
    return Response.redirect(
      "https://klarkx.com" + url.pathname + url.search,
      301
    );
  }
  return context.next();
}
