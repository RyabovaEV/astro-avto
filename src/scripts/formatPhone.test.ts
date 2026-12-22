import { describe, expect, it } from "vitest";
import { cleanPhoneNumber } from "./cleanPhoneNumber";
import { formatPhone } from "./formatPhone";

describe("cleanPhoneNumber", () => {
  it("оставляет только цифры и плюс", () => {
    expect(cleanPhoneNumber("+7 (81368) 46-750")).toBe("+78136846750");
  });

  it("заменяет ведущую 8 на +7", () => {
    expect(cleanPhoneNumber("8 (81368) 46-750")).toBe("+78136846750");
  });

  it("не меняет номер без ведущей 8", () => {
    expect(cleanPhoneNumber("46-750")).toBe("46750");
  });

  it("возвращает пустую строку для пустого ввода", () => {
    expect(cleanPhoneNumber("")).toBe("");
  });
});

describe("formatPhone", () => {
  it("форматирует городской номер", () => {
    expect(formatPhone("78136846750")).toBe("+7 (81368) 46-750");
  });

  it("форматирует мобильный номер", () => {
    expect(formatPhone("89123456789")).toBe("+7 (912) 345-67-89");
  });

  it("принимает номер с разделителями", () => {
    expect(formatPhone("+7 (912) 345-67-89")).toBe("+7 (912) 345-67-89");
  });

  it.each(["46-750", "12345678901", "+7 912 345", ""])(
    "возвращает исходную строку, если номер не распознан: %j",
    (raw) => {
      expect(formatPhone(raw)).toBe(raw);
    },
  );
});
