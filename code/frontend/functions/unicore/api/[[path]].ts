export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const targetUrl = new URL(url.pathname + url.search, 'https://api-staging.abhinavkumarsingh.tech');
  
  const headers = new Headers(context.request.headers);
  headers.set('Host', 'api-staging.abhinavkumarsingh.tech');
  headers.set('X-Forwarded-Host', url.host);
  headers.set('X-Forwarded-Proto', url.protocol.replace(':', ''));

  const newRequest = new Request(targetUrl.toString(), {
    method: context.request.method,
    headers,
    body: ['GET', 'HEAD'].includes(context.request.method) ? undefined : context.request.body,
    redirect: 'manual',
    duplex: 'half'
  } as RequestInit);

  return fetch(newRequest);
};
