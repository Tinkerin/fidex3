export default function Price({ value }: { value: number }) {
  return <span className="font-semibold">{value.toLocaleString("ru-RU")} ₽</span>;
}
