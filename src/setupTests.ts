import "@testing-library/jest-dom/vitest";

// Keep CurrencyProvider on its fallback rate when Node provides fetch.
vi.stubGlobal("fetch", async () => new Response("{}"));
