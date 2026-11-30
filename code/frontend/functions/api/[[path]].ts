export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  // Map /api/* to /unicore/api/*
  const upstreamPath = '/unicore' + url.pathname + url.search;
  const targetUrl = new URL(upstreamPath, 'https://api-staging.abhinavkumarsingh.tech');
  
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
