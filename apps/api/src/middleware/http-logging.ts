import type { Logger } from "pino";
import { pinoHttp } from "pino-http";

/** Operational logs are deliberately allowlisted: credentials, cookies,
 * OAuth query parameters, request bodies and provider errors stay out. */
export function createHttpLogger(logger: Logger) {
  return pinoHttp({
    logger,
    genReqId: req => String(req.headers["x-request-id"]),
    serializers: {
      req: req => ({
        id: req.id,
        method: req.method,
        path: typeof req.url === "string" ? req.url.split(/[?#]/, 1)[0] : undefined,
      }),
      res: res => ({ statusCode: res.statusCode }),
      err: () => ({ code: "REQUEST_ERROR" }),
    },
    customSuccessMessage: () => "Request completed",
    customErrorMessage: () => "Request failed",
  });
}
