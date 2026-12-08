import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseHttpPingPayload } from "./http-ping";
import { parseHttpCheckPayload } from "./http-check";

describe("parseHttpPingPayload", () => {
  it("accepts http and https URLs", () => {
    for (const url of ["http://example.com/", "https://example.com/path"]) {
      assert.equal(parseHttpPingPayload({ url }).url, url);
    }
  });

  it("rejects URLs with other schemes", () => {
    for (const url of [
      "file:///etc/passwd",
      "ftp://example.com/",
      "data:text/plain,ok",
      "javascript:alert(1)",
      "ws://example.com/",
      "gopher://example.com/",
    ]) {
      assert.throws(
        () => parseHttpPingPayload({ url }),
        /url must be http or https/,
      );
    }
  });

  it("rejects a value that is not a URL", () => {
    assert.throws(
      () => parseHttpPingPayload({ url: "example.com" }),
      /url must be http or https/,
    );
  });

  it("keeps a timeout up to 60 seconds", () => {
    assert.equal(
      parseHttpPingPayload({ url: "https://a.com/", timeoutMs: 60_000 })
        .timeoutMs,
      60_000,
    );
    assert.equal(
      parseHttpPingPayload({ url: "https://a.com/", timeoutMs: 1_000 })
        .timeoutMs,
      1_000,
    );
  });

  it("caps a longer timeout at 60 seconds", () => {
    for (const timeoutMs of [60_001, 3_600_000, Number.MAX_SAFE_INTEGER]) {
      assert.equal(
        parseHttpPingPayload({ url: "https://a.com/", timeoutMs }).timeoutMs,
        60_000,
      );
    }
  });

  it("falls back to 10 seconds for an invalid timeout", () => {
    for (const timeoutMs of [0, -1, Number.POSITIVE_INFINITY, "5000"]) {
      assert.equal(
        parseHttpPingPayload({ url: "https://a.com/", timeoutMs }).timeoutMs,
        10_000,
      );
    }
  });
});

describe("parseHttpCheckPayload", () => {
  it("rejects URLs with other schemes", () => {
    for (const url of ["file:///etc/passwd", "ftp://example.com/"]) {
      assert.throws(
        () => parseHttpCheckPayload({ url }),
        /url must be http or https/,
      );
    }
  });

  it("caps the timeout at 10 seconds", () => {
    assert.equal(
      parseHttpCheckPayload({ url: "https://a.com/", timeoutMs: 600_000 })
        .timeoutMs,
      10_000,
    );
  });
});
