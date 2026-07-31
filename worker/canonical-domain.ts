export function getCanonicalDomainRedirect(
  request: Request,
): Response | null {
  const url = new URL(request.url);

  if (url.hostname.toLowerCase() !== "www.qidmu.com") {
    return null;
  }

  url.protocol = "https:";
  url.hostname = "qidmu.com";
  url.port = "";

  return Response.redirect(url.toString(), 308);
}
