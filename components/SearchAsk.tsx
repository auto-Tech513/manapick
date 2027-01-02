import css from "./SearchAsk.module.css";

/**
 * 検索欄の下に置く「話し言葉・条件で探す」の入口（正本は ops/kit/netsearch）。
 * 押すと、まとめて検索（/net-search.js）が例文を入れた状態で開き、条件のタグ・しぼりこみ・くらべる表が使える。
 */
export default function SearchAsk({ items, label = "話し言葉でも探せます", tone }: { items: string[]; label?: string; tone?: "dark" }) {
  return (
    <div className={`${css.ask}${tone === "dark" ? ` ${css.dark}` : ""}`}>
      <span>{label}</span>
      <div>
        {items.map((text) => (
          <button key={text} type="button" data-net-search={text}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
