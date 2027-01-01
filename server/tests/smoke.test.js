const request = require("supertest");
const app = require("../app");

describe("API smoke test", () => {
    test("GET /api/health returns a healthy response", async () => {
        const response = await request(app).get("/api/health");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            success: true,
            message: "Job Tracker API is running"
        });
    });
});
