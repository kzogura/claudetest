type Props = {
  value: string;
};

/**
 * 電卓のディスプレイ部分
 * 入力中の値や計算結果を表示
 */
export function Display({ value }: Props) {
  return (
    <div className="bg-gray-800 text-white text-right text-3xl p-4 rounded-lg mb-4 min-h-[60px] flex items-center justify-end overflow-hidden">
      <span className="truncate">{value || "0"}</span>
    </div>
  );
}
