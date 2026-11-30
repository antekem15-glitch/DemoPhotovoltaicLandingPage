export const config = {
  matcher: ['/']
};

export default function middleware(request: Request): Response {
  const url = new URL(request.url);
  const queryVariant = url.searchParams.get('v');
  const cookieHeader = request.headers.get('cookie') ?? '';
  const match = cookieHeader.match(/(?:^|;\s*)eg_ab_variant=(A|B)/);

  let variant: 'A' | 'B';
  let shouldSetCookie = false;

  if (queryVariant === 'A' || queryVariant === 'B') {
    variant = queryVariant;
    shouldSetCookie = true;
  } else if (match && (match[1] === 'A' || match[1] === 'B')) {
    variant = match[1];
  } else {
    variant = Math.random() < 0.5 ? 'A' : 'B';
    shouldSetCookie = true;
  }

  const responseHeaders = new Headers();
  responseHeaders.set('x-ab-variant', variant);

  if (shouldSetCookie) {
    responseHeaders.append(
      'Set-Cookie',
      `eg_ab_variant=${variant}; Path=/; Max-Age=2592000; SameSite=Lax; Secure`
    );
  }

  return new Response(null, {
    headers: responseHeaders
  });
}