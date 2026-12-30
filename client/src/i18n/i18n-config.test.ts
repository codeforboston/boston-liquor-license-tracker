import { afterEach, describe, expect, it, vi } from "vitest";
import { getBestMatchLocale } from "./i18n-config";
import { getStoredLocale } from "./stored-locale";

vi.mock("./stored-locale", () => ({
  getStoredLocale: vi.fn(),
}));

afterEach(() => {
  vi.resetAllMocks();
  vi.unstubAllGlobals();
});

function setBrowserLanguages(languages: string[]) {
  vi.stubGlobal("navigator", { languages, language: languages[0] });
}

describe("getBestMatchLocale", () => {
  it.each([
    ["zh-HK", "zh-TW"],
    ["zh-MO", "zh-TW"],
    ["zh-SG", "zh-CN"],
    ["zh-MY", "zh-CN"],
    ["zh-Hant", "zh-TW"],
    ["zh-Hans", "zh-CN"],
    ["zh-Hant-SG", "zh-TW"],
    ["zh-Hans-HK", "zh-CN"],
    ["zh-HK-u-nu-hanidec", "zh-TW"],
  ])("maps %s to %s", (browserLocale, expected) => {
    setBrowserLanguages([browserLocale]);
    expect(getBestMatchLocale()).toBe(expected);
  });

  it("uses the saved selection before the browser language", () => {
    vi.mocked(getStoredLocale).mockReturnValue("en-US");
    setBrowserLanguages(["zh-HK"]);
    expect(getBestMatchLocale()).toBe("en-US");
  });

  it("preserves the browser language preference order", () => {
    setBrowserLanguages(["en-US", "zh-HK"]);
    expect(getBestMatchLocale()).toBe("en-US");
  });

  it("falls back to English for an unsupported language", () => {
    setBrowserLanguages(["ja-JP"]);
    expect(getBestMatchLocale()).toBe("en-US");
  });
});
