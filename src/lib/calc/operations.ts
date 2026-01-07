/**
 * 四則演算のビジネスロジック
 * UIから完全に分離された純粋関数
 */

/**
 * 加算
 */
export function add(a: number, b: number): number {
  return a + b;
}

/**
 * 減算
 */
export function subtract(a: number, b: number): number {
  return a - b;
}

/**
 * 乗算
 */
export function multiply(a: number, b: number): number {
  return a * b;
}

/**
 * 除算
 * @throws 0除算の場合はnullを返す（UIでエラー表示に変換）
 */
export function divide(a: number, b: number): number | null {
  if (b === 0) {
    return null;
  }
  return a / b;
}

/**
 * 演算子に応じた計算を実行
 */
export type Operator = "+" | "-" | "*" | "/";

export function calculate(
  left: number,
  operator: Operator,
  right: number
): number | null {
  switch (operator) {
    case "+":
      return add(left, right);
    case "-":
      return subtract(left, right);
    case "*":
      return multiply(left, right);
    case "/":
      return divide(left, right);
    default:
      return null;
  }
}
