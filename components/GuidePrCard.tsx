import Phrase from "@/components/Phrase";
import TrackedPrLink from "@/components/TrackedPrLink";
import { prActionLabel, prActionsFor, prBadgeLabel, prKindOf, type GuidePrLink } from "@/lib/pr-links";

type GuidePrCardProps = {
  genre: string;
  item: GuidePrLink;
  placement: string;
  // true のとき、教材名と説明を文節で折り返す（語の途中で改行しない）。既定は false（既存の表示を変えない）
  phrase?: boolean;
};

export default function GuidePrCard({ genre, item, placement, phrase = false }: GuidePrCardProps) {
  const kind = prKindOf(item);
  const actions = prActionsFor(item);

  return (
    <article className="guide-pr-card is-affiliate">
      <span className="guide-pr-card-pr">{prBadgeLabel(kind)}</span>
      <strong>{phrase ? <Phrase>{keepCodes(item.label)}</Phrase> : item.label}</strong>
      <span>{phrase ? <Phrase>{item.note}</Phrase> : item.note}</span>
      <div className="guide-pr-action-row" aria-label={item.label + "の購入・申込先"}>
        {actions.map((action) => (
          <TrackedPrLink
            key={action.store + action.url}
            className={"guide-pr-action is-" + action.store}
            href={action.url}
            genre={genre}
            kind={kind}
            label={item.label}
            placement={placement}
            store={action.store}
          >
            {prActionLabel(action, kind)}
          </TrackedPrLink>
        ))}
      </div>
    </article>
  );
}

// 型番・試験コード（「CLF-C02」「SAA-C03」）はハイフンの後で折れないように1つにまとめる（phrase のときだけ）
function keepCodes(text: string) {
  const parts = text.split(/([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)/);
  if (parts.length === 1) return text;
  return parts.map((part, index) => (index % 2 === 1 ? <span key={index} className="whitespace-nowrap">{part}</span> : part));
}
