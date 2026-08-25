process.env.JWT_SECRET = "test-secret";
process.env.DATABASE_STORAGE = ":memory:";

const request = require("supertest");
const app = require("../src/app");
const { sequelize } = require("../src/models");

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe("auth", () => {
  it("registra e faz login com sucesso", async () => {
    const register = await request(app).post("/api/auth/register").send({
      name: "Giovane",
      email: "giovane@example.com",
      password: "senha123",
    });
    expect(register.status).toBe(201);
    expect(register.body.access_token).toBeDefined();

    const login = await request(app).post("/api/auth/login").send({
      email: "giovane@example.com",
      password: "senha123",
    });
    expect(login.status).toBe(200);
    expect(login.body.access_token).toBeDefined();
  });

  it("rejeita senha incorreta", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Outra Pessoa",
      email: "outra@example.com",
      password: "senha123",
    });

    const login = await request(app).post("/api/auth/login").send({
      email: "outra@example.com",
      password: "errada",
    });
    expect(login.status).toBe(401);
  });
});
