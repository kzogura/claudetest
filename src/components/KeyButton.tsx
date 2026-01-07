type Props = {
  label: string;
  onClick: () => void;
  variant?: "number" | "operator" | "action";
  wide?: boolean;
};

/**
 * 電卓の個別キーボタン
 */
export function KeyButton({
  label,
  onClick,
  variant = "number",
  wide = false,
}: Props) {
  const baseStyle =
    "text-xl font-semibold rounded-lg transition-colors active:scale-95";

  const variantStyles = {
    number: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    operator: "bg-orange-500 hover:bg-orange-600 text-white",
    action: "bg-gray-400 hover:bg-gray-500 text-gray-800",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyle} ${variantStyles[variant]} ${wide ? "col-span-2" : ""} h-16`}
    >
      {label}
    </button>
  );
}
