import assert from "node:assert/strict";
import { createServer } from "node:http";
import { Writable } from "node:stream";
import test from "node:test";
import express from "express";
import pino from "pino";
import { createHttpLogger } from "./http-logging.js";
import { requestId } from "./requestId.js";

test("HTTP logging omits authorization, cookies, OAuth query, body, provider errors and spoofed request ID", async () => {
  const lines: string[] = [];
  const logger = pino({}, new Writable({
    write(chunk, _encoding, callback) { lines.push(chunk.toString()); callback(); },
  }));
  const app = express();
  app.use(requestId);
  app.use(createHttpLogger(logger));
  app.use(express.json());
  app.post("/api/github/callback", (_req, res) => {
    res.setHeader("Set-Cookie", "token=secret-response-cookie");
    res.status(500).json({ error: "secret-response-body" });
  });
  const server = createServer(app);
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  try {
    const address = server.address();
    assert.ok(address && typeof address !== "string");
    const response = await fetch(`http://127.0.0.1:${address.port}/api/github/callback?code=secret-code&state=secret-state`, {
      method: "POST",
      headers: { Authorization: "Bearer secret-auth", Cookie: "session=secret-cookie", "X-Request-ID": "secret-id", "Content-Type": "application/json" },
      body: JSON.stringify({ token: "secret-body" }),
    });
    await response.text();
    const id = response.headers.get("x-request-id");
    assert.match(id || "", /^[a-f0-9-]{36}$/);
    assert.equal(response.status, 500);
    const logged = lines.join("");
    assert.ok(!logged.includes("secret-"), logged);
    assert.ok(logged.includes("/api/github/callback"));
    const entry = JSON.parse(lines.at(-1)!);
    assert.equal(entry.req.id, id);
    assert.equal(entry.res.statusCode, 500);
    assert.equal(entry.err.code, "REQUEST_ERROR");
  } finally {
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
