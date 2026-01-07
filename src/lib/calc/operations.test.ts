import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide, calculate } from "./operations";

describe("add", () => {
  it("正の整数同士の加算", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("負の数を含む加算", () => {
    expect(add(-2, 3)).toBe(1);
    expect(add(2, -3)).toBe(-1);
    expect(add(-2, -3)).toBe(-5);
  });

  it("小数の加算", () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  it("ゼロを含む加算", () => {
    expect(add(5, 0)).toBe(5);
    expect(add(0, 5)).toBe(5);
  });
});

describe("subtract", () => {
  it("正の整数同士の減算", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  it("負の数を含む減算", () => {
    expect(subtract(-5, 3)).toBe(-8);
    expect(subtract(5, -3)).toBe(8);
    expect(subtract(-5, -3)).toBe(-2);
  });

  it("小数の減算", () => {
    expect(subtract(0.5, 0.2)).toBeCloseTo(0.3);
  });

  it("ゼロを含む減算", () => {
    expect(subtract(5, 0)).toBe(5);
    expect(subtract(0, 5)).toBe(-5);
  });
});

describe("multiply", () => {
  it("正の整数同士の乗算", () => {
    expect(multiply(4, 5)).toBe(20);
  });

  it("負の数を含む乗算", () => {
    expect(multiply(-4, 5)).toBe(-20);
    expect(multiply(4, -5)).toBe(-20);
    expect(multiply(-4, -5)).toBe(20);
  });

  it("小数の乗算", () => {
    expect(multiply(0.5, 0.4)).toBeCloseTo(0.2);
  });

  it("ゼロを含む乗算", () => {
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(0, 5)).toBe(0);
  });
});

describe("divide", () => {
  it("正の整数同士の除算", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("割り切れない除算", () => {
    expect(divide(10, 3)).toBeCloseTo(3.333333);
  });

  it("負の数を含む除算", () => {
    expect(divide(-10, 2)).toBe(-5);
    expect(divide(10, -2)).toBe(-5);
    expect(divide(-10, -2)).toBe(5);
  });

  it("小数の除算", () => {
    expect(divide(0.6, 0.2)).toBeCloseTo(3);
  });

  it("0除算はnullを返す", () => {
    expect(divide(10, 0)).toBeNull();
    expect(divide(0, 0)).toBeNull();
    expect(divide(-5, 0)).toBeNull();
  });

  it("ゼロを正の数で割ると0", () => {
    expect(divide(0, 5)).toBe(0);
  });
});

describe("calculate", () => {
  it("加算演算子", () => {
    expect(calculate(2, "+", 3)).toBe(5);
  });

  it("減算演算子", () => {
    expect(calculate(5, "-", 3)).toBe(2);
  });

  it("乗算演算子", () => {
    expect(calculate(4, "*", 5)).toBe(20);
  });

  it("除算演算子", () => {
    expect(calculate(10, "/", 2)).toBe(5);
  });

  it("0除算はnullを返す", () => {
    expect(calculate(10, "/", 0)).toBeNull();
  });

  it("連続計算のシミュレーション: 2 + 3 = 5, 5 + 4 = 9", () => {
    const result1 = calculate(2, "+", 3);
    expect(result1).toBe(5);
    if (result1 !== null) {
      const result2 = calculate(result1, "+", 4);
      expect(result2).toBe(9);
    }
  });
});
