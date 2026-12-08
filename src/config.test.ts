import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "./config";

const originalEnv = { ...process.env };

function withApiUrl(apiUrl: string): void {
  process.env.SCANUP_API_URL = apiUrl;
}

describe("loadConfig SCANUP_API_URL", () => {
  beforeEach(() => {
    process.env.SCANUP_NODE_TOKEN = "token";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("accepts https and strips trailing slashes", () => {
    withApiUrl("https://api.scanup.ru//");
    assert.equal(loadConfig().apiUrl, "https://api.scanup.ru");
  });

  it("accepts http for local hosts", () => {
    for (const apiUrl of [
      "http://localhost:3000",
      "http://LOCALHOST:3000",
      "http://127.0.0.1:3000",
      "http://[::1]:3000",
    ]) {
      withApiUrl(apiUrl);
      assert.equal(loadConfig().apiUrl, apiUrl);
    }
  });

  it("refuses http for any other host", () => {
    for (const apiUrl of [
      "http://api.scanup.ru",
      "http://10.0.0.5:3000",
      "http://localhost.example.com",
      "http://127.0.0.2:3000",
    ]) {
      withApiUrl(apiUrl);
      assert.throws(() => loadConfig(), /SCANUP_API_URL must use https:\/\//);
    }
  });

  it("refuses other schemes and invalid values", () => {
    withApiUrl("ftp://api.scanup.ru");
    assert.throws(() => loadConfig(), /SCANUP_API_URL must use https:\/\//);
    withApiUrl("api.scanup.ru");
    assert.throws(() => loadConfig(), /SCANUP_API_URL is not a valid URL/);
  });

  it("still requires the variable", () => {
    delete process.env.SCANUP_API_URL;
    assert.throws(() => loadConfig(), /SCANUP_API_URL is not set/);
  });
});
