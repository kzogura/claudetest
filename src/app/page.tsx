"use client";

import { useState } from "react";
import { Display, Keypad } from "@/components";
import { calculate, type Operator } from "@/lib/calc";

type CalculatorState = {
  display: string;
  leftOperand: number | null;
  operator: Operator | null;
  waitingForRightOperand: boolean;
};

const initialState: CalculatorState = {
  display: "0",
  leftOperand: null,
  operator: null,
  waitingForRightOperand: false,
};

export default function Home() {
  const [state, setState] = useState<CalculatorState>(initialState);

  // 数字入力
  const handleNumberClick = (num: string) => {
    setState((prev) => {
      // エラー表示中は数字入力でリセット
      if (prev.display === "Error") {
        return { ...initialState, display: num === "." ? "0." : num };
      }

      // 演算子の後の最初の数字入力
      if (prev.waitingForRightOperand) {
        return {
          ...prev,
          display: num === "." ? "0." : num,
          waitingForRightOperand: false,
        };
      }

      // 小数点の処理
      if (num === ".") {
        if (prev.display.includes(".")) {
          return prev; // 既に小数点があれば無視
        }
        return { ...prev, display: prev.display + "." };
      }

      // 通常の数字入力
      if (prev.display === "0") {
        return { ...prev, display: num };
      }

      return { ...prev, display: prev.display + num };
    });
  };

  // 演算子入力
  const handleOperatorClick = (op: string) => {
    setState((prev) => {
      // エラー表示中は無視
      if (prev.display === "Error") {
        return prev;
      }

      const currentValue = parseFloat(prev.display);
      const operator = op as Operator;

      // 既に演算子と左オペランドがある場合は、先に計算を実行
      if (prev.leftOperand !== null && prev.operator && !prev.waitingForRightOperand) {
        const result = calculate(prev.leftOperand, prev.operator, currentValue);
        if (result === null) {
          return { ...initialState, display: "Error" };
        }
        return {
          display: String(result),
          leftOperand: result,
          operator,
          waitingForRightOperand: true,
        };
      }

      // 最初の演算子入力、または演算子の変更
      return {
        ...prev,
        leftOperand: currentValue,
        operator,
        waitingForRightOperand: true,
      };
    });
  };

  // イコール（計算実行）
  const handleEqualsClick = () => {
    setState((prev) => {
      // エラー表示中は無視
      if (prev.display === "Error") {
        return prev;
      }

      // 演算子がない場合は何もしない
      if (prev.leftOperand === null || prev.operator === null) {
        return prev;
      }

      const rightOperand = parseFloat(prev.display);
      const result = calculate(prev.leftOperand, prev.operator, rightOperand);

      if (result === null) {
        return { ...initialState, display: "Error" };
      }

      // 連続計算に対応: 結果を左オペランドとして保持しつつ、演算子はクリア
      return {
        display: String(result),
        leftOperand: result,
        operator: null,
        waitingForRightOperand: false,
      };
    });
  };

  // クリア（全リセット）
  const handleClearClick = () => {
    setState(initialState);
  };

  // バックスペース（1文字削除）
  const handleBackspaceClick = () => {
    setState((prev) => {
      // エラー表示中はリセット
      if (prev.display === "Error") {
        return initialState;
      }

      // 演算子待ちの状態では何もしない
      if (prev.waitingForRightOperand) {
        return prev;
      }

      // 1文字しかない場合は0に
      if (prev.display.length === 1) {
        return { ...prev, display: "0" };
      }

      // 負の数で2文字（例: "-5"）の場合は0に
      if (prev.display.length === 2 && prev.display.startsWith("-")) {
        return { ...prev, display: "0" };
      }

      return { ...prev, display: prev.display.slice(0, -1) };
    });
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-xs">
        <h1 className="text-center text-gray-600 text-lg mb-4">10キー電卓</h1>
        <Display value={state.display} />
        <Keypad
          onNumberClick={handleNumberClick}
          onOperatorClick={handleOperatorClick}
          onEqualsClick={handleEqualsClick}
          onClearClick={handleClearClick}
          onBackspaceClick={handleBackspaceClick}
        />
      </div>
    </main>
  );
}
