import { KeyButton } from "./KeyButton";

type Props = {
  onNumberClick: (num: string) => void;
  onOperatorClick: (op: string) => void;
  onEqualsClick: () => void;
  onClearClick: () => void;
  onBackspaceClick: () => void;
};

/**
 * 電卓のキーパッド全体
 * 10キー + 演算子 + アクションボタン
 */
export function Keypad({
  onNumberClick,
  onOperatorClick,
  onEqualsClick,
  onClearClick,
  onBackspaceClick,
}: Props) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {/* 1行目: C, ⌫, (空), ÷ */}
      <KeyButton label="C" onClick={onClearClick} variant="action" />
      <KeyButton label="⌫" onClick={onBackspaceClick} variant="action" />
      <KeyButton label="" onClick={() => {}} variant="action" />
      <KeyButton label="÷" onClick={() => onOperatorClick("/")} variant="operator" />

      {/* 2行目: 7, 8, 9, × */}
      <KeyButton label="7" onClick={() => onNumberClick("7")} />
      <KeyButton label="8" onClick={() => onNumberClick("8")} />
      <KeyButton label="9" onClick={() => onNumberClick("9")} />
      <KeyButton label="×" onClick={() => onOperatorClick("*")} variant="operator" />

      {/* 3行目: 4, 5, 6, - */}
      <KeyButton label="4" onClick={() => onNumberClick("4")} />
      <KeyButton label="5" onClick={() => onNumberClick("5")} />
      <KeyButton label="6" onClick={() => onNumberClick("6")} />
      <KeyButton label="-" onClick={() => onOperatorClick("-")} variant="operator" />

      {/* 4行目: 1, 2, 3, + */}
      <KeyButton label="1" onClick={() => onNumberClick("1")} />
      <KeyButton label="2" onClick={() => onNumberClick("2")} />
      <KeyButton label="3" onClick={() => onNumberClick("3")} />
      <KeyButton label="+" onClick={() => onOperatorClick("+")} variant="operator" />

      {/* 5行目: 0(wide), ., = */}
      <KeyButton label="0" onClick={() => onNumberClick("0")} wide />
      <KeyButton label="." onClick={() => onNumberClick(".")} />
      <KeyButton label="=" onClick={onEqualsClick} variant="operator" />
    </div>
  );
}
