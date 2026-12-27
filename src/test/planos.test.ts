import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../../api/planos";
import publicados from "../data/planos.json";

const fetchMock = vi.fn();
const file = (data: unknown) => {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  return new Response(JSON.stringify({ content: btoa(String.fromCharCode(...bytes)) }));
};

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock.mockReset());
  vi.stubEnv("GITHUB_TOKEN", "expirado");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("GET /api/planos", () => {
  it("lê sem token quando o GitHub recusa o token, com os acentos certos", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 401 })).mockResolvedValueOnce(file([{ name: "Automação" }]));
    const res = await handler();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([{ name: "Automação" }]);
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe("Bearer expirado");
    expect(fetchMock.mock.calls[1][1].headers.Authorization).toBeUndefined();
  });

  it("usa os preços da publicação quando o GitHub falha", async () => {
    fetchMock.mockRejectedValue(new Error("rede"));
    const res = await handler();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual(publicados);
  });
});
