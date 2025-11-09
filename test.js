const request = require("supertest");
const app = require("./app");  // Import the app, not server.js

describe("API Mock Tests", () => {
  it("GET /api/test returns mock users", async () => {
    const res = await request(app).get("/api/test");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[1].name).toBe("Bob");
  });

  it("POST /api/test echoes input", async () => {
    const res = await request(app)
      .post("/api/test")
      .send({ query: "Keploy demo" });
    expect(res.status).toBe(200);
    expect(res.body.input.query).toBe("Keploy demo");
  });
});
