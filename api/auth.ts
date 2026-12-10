import type { VercelRequest, VercelResponse } from "@vercel/node";
import crypto from "crypto";
import { client, OAUTH_STATE_COOKIE } from "./_lib/oauth2";

export const randomString = () => crypto.randomBytes(16).toString("hex");

export default (req: VercelRequest, res: VercelResponse) => {
  const { host } = req.headers;
  const state = randomString();

  const url = client.authorizeURL({
    redirect_uri: `https://${host}/api/callback`,
    scope: "repo,user",
    state,
  });

  res.setHeader(
    "Set-Cookie",
    `${OAUTH_STATE_COOKIE}=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api/callback; Max-Age=600`
  );
  res.setHeader("Cache-Control", "no-store");
  res.writeHead(302, { Location: url });
  res.end();
};
