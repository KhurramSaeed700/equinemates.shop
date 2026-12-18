# Shop authentication

Status: not configured or verified. The account page renders Clerk SignIn; no simulated Shop button is rendered. A Shop session alone does not authenticate the Clerk-backed cart, account, or checkout endpoints.

The integration requires a Shop OAuth application and a custom social connection in Clerk. Existing Clerk keys and Shopify Storefront API tokens do not replace Shop OAuth credentials.

1. Create a Shop app in Shopify's Developer Dashboard and obtain its OAuth client ID and secret.
2. In the relevant Clerk instance, open SSO connections → Add connection → For all users → Custom provider. Use name Shop and key shop so existing purple button styling matches.
3. Configure the Shop OIDC endpoints using the official documentation, client credentials, scopes openid and email, and PKCE. Preserve verified email semantics; do not default unverified email claims to true.
4. Register Clerk's displayed authorized redirect URL in the Shop app and enable the connection. Configure development and production instances separately.
5. Clerk's SignIn component displays configured social connections automatically. Test new and returning users and verify that a real Clerk session can access the account and cart after Shop authentication.

The recognizable “Continue as …” prompt is controlled by Shop and returning-user recognition. The exact embedded prompt shown on Shopify Online Store is not guaranteed by a Clerk redirect connection. If that exact embedded experience is required, implement Shop SDK login with a verified server-side identity-to-Clerk session bridge; do not trust browser-supplied email or a client completion event as proof of identity.

Never commit OAuth secrets. Enter them in the provider dashboard or the appropriate secret store.

Official references:

- https://clerk.com/docs/guides/configure/auth-strategies/social-connections/custom-provider
- https://shopify.dev/docs/api/commerce-components/pay/identify-shop-users
- https://shopify.dev/docs/api/shop-sdk/reference/login
