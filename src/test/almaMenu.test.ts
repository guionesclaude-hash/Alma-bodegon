import { describe, expect, it } from "vitest";

import { cashPrice, executiveMenu, formatPrice } from "@/data/almaMenu";

describe("precio en efectivo", () => {
  it("aplica 10% OFF a los tres menús ejecutivos", () => {
    expect(executiveMenu.options.map((o) => [o.price, cashPrice(o.price)])).toEqual([
      [20000, 18000],
      [24000, 21600],
      [28000, 25200],
    ]);
  });

  it("muestra los precios con punto de miles", () => {
    expect(formatPrice(21600)).toBe("$21.600");
    expect(formatPrice(4500)).toBe("$4.500");
  });
});
