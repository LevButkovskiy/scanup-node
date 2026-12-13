import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter, once } from "node:events";
import tls from "node:tls";
import { parseSslCheckPayload, runSslCheck } from "./ssl-check";

const IMPLICIT_TLS_PORTS = [
  443, 465, 636, 853, 990, 992, 993, 994, 995, 2083, 2087, 2096, 5061, 5986,
  6697, 8443, 8883, 9443,
];

describe("parseSslCheckPayload", () => {
  it("uses port 443 when the payload has no port", () => {
    assert.deepEqual(parseSslCheckPayload({ host: "example.com" }), {
      host: "example.com",
      port: 443,
    });
    assert.deepEqual(
      parseSslCheckPayload({ host: "example.com", port: null }),
      { host: "example.com", port: 443 },
    );
  });

  it("accepts every implicit TLS port", () => {
    for (const port of IMPLICIT_TLS_PORTS) {
      assert.deepEqual(parseSslCheckPayload({ host: "example.com", port }), {
        host: "example.com",
        port,
      });
    }
  });

  it("rejects ports outside the allowlist", () => {
    for (const port of [22, 25, 80, 3306, 5432, 6379, 8080, 1, 65535]) {
      assert.throws(
        () => parseSslCheckPayload({ host: "example.com", port }),
        /port is not allowed/,
      );
    }
  });

  it("rejects a port that is not an integer from the allowlist", () => {
    for (const port of [0, -443, 443.5, 70000, "443", Number.NaN, {}]) {
      assert.throws(
        () => parseSslCheckPayload({ host: "example.com", port }),
        /port is not allowed/,
      );
    }
  });

  it("rejects an empty host", () => {
    assert.throws(() => parseSslCheckPayload({ host: "" }), /host is missing/);
    assert.throws(() => parseSslCheckPayload({}), /host is missing/);
  });
});

it("closes a TLS connection when the handshake reaches the deadline", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const socket = Object.assign(new EventEmitter(), {
    destroy(error?: Error) {
      if (error) socket.emit("error", error);
    },
  });
  const events = new EventEmitter();
  const connected = once(events, "connected");
  t.mock.method(tls, "connect", () => {
    events.emit("connected");
    return socket;
  });

  const result = runSslCheck({ host: "1.1.1.1", port: 443 });
  await connected;
  t.mock.timers.tick(10_000);

  assert.equal((await result).error, "SSL connection timed out");
});
