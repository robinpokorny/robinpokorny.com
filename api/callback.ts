import type { VercelRequest, VercelResponse } from "@vercel/node";
import crypto from "crypto";
import {
  client,
  OAUTH_STATE_COOKIE,
  parseCookies,
  renderBody,
} from "./_lib/oauth2";

const encoder = new TextEncoder();

const statesMatch = (expected: string, actual: string): boolean => {
  const a = encoder.encode(expected);
  const b = encoder.encode(actual);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

export default async (req: VercelRequest, res: VercelResponse) => {
  const code = typeof req.query.code === "string" ? req.query.code : "";
  const state = typeof req.query.state === "string" ? req.query.state : "";
  const { host } = req.headers;
  const cookies = parseCookies(req.headers.cookie);
  const expectedState = cookies[OAUTH_STATE_COOKIE] ?? "";

  res.setHeader("Cache-Control", "no-store");
  res.setHeader(
    "Set-Cookie",
    `${OAUTH_STATE_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/api/callback; Max-Age=0`
  );

  if (!code || !state || !expectedState || !statesMatch(expectedState, state)) {
    res.status(400).send(renderBody("error", { message: "Invalid OAuth state" }));
    return;
  }

  try {
    const { token } = await client.getToken({
      code,
      redirect_uri: `https://${host}/api/callback`,
    });

    res.status(200).send(
      renderBody("success", {
        token: token.access_token as string,
        provider: "github",
      })
    );
  } catch (e) {
    const message = e instanceof Error ? e.message : "Authentication failed";
    res.status(200).send(renderBody("error", { message }));
  }
};
