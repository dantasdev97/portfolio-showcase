import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../../api/orcamento";

const post = (body: unknown) =>
  handler(new Request("http://x/api/orcamento", { method: "POST", body: JSON.stringify(body) }));
const valid = { origem: "contacto", nome: "Ana", email: "ana@example.com", mensagem: "Olá" };
const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock.mockReset().mockResolvedValue(new Response(null, { status: 201 })));
  vi.stubEnv("SUPABASE_URL", "https://db.test");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "key");
  for (const k of ["RESEND_API_KEY", "LEAD_EMAIL_FROM", "LEAD_EMAIL_TO"]) vi.stubEnv(k, "");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/orcamento", () => {
  it("guarda o pedido na base de dados privada", async () => {
    expect((await post(valid)).status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://db.test/rest/v1/leads");
    expect(JSON.parse(init.body)).toMatchObject({ nome: "Ana", origem: "contacto", mensagem: "Olá" });
  });

  it("não finge sucesso quando nada está configurado", async () => {
    vi.stubEnv("SUPABASE_URL", "");
    expect((await post(valid)).status).toBe(502);
  });

  it("não finge sucesso quando a base de dados falha", async () => {
    fetchMock.mockRejectedValue(new Error("rede"));
    expect((await post(valid)).status).toBe(502);
  });

  it("aceita o pedido se só o email funcionar", async () => {
    for (const k of ["RESEND_API_KEY", "LEAD_EMAIL_FROM", "LEAD_EMAIL_TO"]) vi.stubEnv(k, "x");
    fetchMock.mockImplementation(async (url: string) =>
      new Response(null, { status: url.includes("resend") ? 200 : 500 }));
    expect((await post(valid)).status).toBe(200);
  });

  it.each([
    ["sem contacto", { nome: "Ana", mensagem: "Olá" }],
    ["email inválido", { ...valid, email: "ana" }],
    ["sem mensagem", { ...valid, mensagem: " " }],
    ["corpo nulo", null],
  ])("recusa: %s", async (_name, body) => {
    expect((await post(body)).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("descarta bots", async () => {
    expect((await post({ ...valid, website: "spam" })).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
