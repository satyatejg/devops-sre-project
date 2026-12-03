
const { test } = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../index");

test("GET /health should return healthy status", async () => {
  const response = await request(app).get("/health");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.status, "UP");
});

test("GET /api/info should return application information", async () => {
  const response = await request(app).get("/api/info");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(
    response.body.application,
    "SafeAI DevOps Assessment"
  );
});

