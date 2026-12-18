import { describe, it, expect } from "vitest";
import { extractLegacyApiKey, scrubLegacySettings } from "./aiKeyStore";

describe("extractLegacyApiKey", () => {
  it("returns null for missing settings blob", () => {
    expect(extractLegacyApiKey(null)).toBeNull();
  });

  it("returns null when the blob has no aiApiKey field", () => {
    const blob = JSON.stringify({ theme: "dark" });
    expect(extractLegacyApiKey(blob)).toBeNull();
  });

  it("returns null for an empty-string aiApiKey", () => {
    const blob = JSON.stringify({ aiApiKey: "" });
    expect(extractLegacyApiKey(blob)).toBeNull();
  });

  it("extracts a legacy key", () => {
    const blob = JSON.stringify({ theme: "dark", aiApiKey: "sk-secret", aiModel: "gpt-5" });
    expect(extractLegacyApiKey(blob)).toBe("sk-secret");
  });

  it("returns null for malformed JSON instead of throwing", () => {
    expect(extractLegacyApiKey("not json")).toBeNull();
  });
});

describe("scrubLegacySettings", () => {
  it("removes the key and keeps the other settings", () => {
    const blob = JSON.stringify({ theme: "dark", aiApiKey: "sk-secret", aiModel: "gpt-5" });
    const scrubbed = JSON.parse(scrubLegacySettings(blob));
    expect(scrubbed).not.toHaveProperty("aiApiKey");
    expect(scrubbed.theme).toBe("dark");
    expect(scrubbed.aiModel).toBe("gpt-5");
  });
});
