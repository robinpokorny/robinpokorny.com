import { AuthorizationCode } from "simple-oauth2";

export const OAUTH_STATE_COOKIE = "oauth_state";

export const client = new AuthorizationCode({
  client: {
    id: process.env.OAUTH_CLIENT_ID ?? "",
    secret: process.env.OAUTH_CLIENT_SECRET ?? "",
  },
  auth: {
    tokenHost: "https://github.com",
    tokenPath: "/login/oauth/access_token",
    authorizePath: "/login/oauth/authorize",
  },
});

export const parseCookies = (header?: string): Record<string, string> => {
  if (!header) return {};
  return Object.fromEntries(
    header
      .split(";")
      .map((part) => {
        const idx = part.indexOf("=");
        if (idx === -1) return null;
        return [
          part.slice(0, idx).trim(),
          decodeURIComponent(part.slice(idx + 1).trim()),
        ] as const;
      })
      .filter((entry): entry is readonly [string, string] => entry !== null)
  );
};

type RenderBody = {
  (status: "success", content: { token: string; provider: "github" }): string;
  (status: "error", content: { message: string }): string;
};

export const renderBody: RenderBody = (status, content) => {
  const payload = JSON.stringify(
    `authorization:github:${status}:${JSON.stringify(content)}`
  ).replace(/</g, "\\u003c");

  return `<!doctype html>
<html>
  <body>
    <script>
      (function () {
        if (!window.opener) return;
        const allowedOrigins = [
          "https://robinpokorny.com",
          "https://www.robinpokorny.com"
        ];
        const isAllowedOrigin = (origin) =>
          allowedOrigins.includes(origin) ||
          /^https:\\/\\/robinpokorny-[a-z0-9-]+\\.vercel\\.app$/.test(origin);

        const receiveMessage = (message) => {
          if (message.source !== window.opener || !isAllowedOrigin(message.origin)) {
            return;
          }
          window.opener.postMessage(${payload}, message.origin);
          window.removeEventListener("message", receiveMessage, false);
        };

        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:github", "*");
      })();
    </script>
  </body>
</html>`;
};
