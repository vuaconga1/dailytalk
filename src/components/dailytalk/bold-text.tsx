import { boldSegments } from "@/data/wewin-dailytalk";

/** Renders dialogue text with vocabulary phrases in bold accent color. */
export function BoldText({ text, bold }: { text: string; bold: string[] }) {
  return (
    <>
      {boldSegments(text, bold).map((seg, i) =>
        seg.bold ? (
          <strong key={i} className="font-bold text-[#8B4513]">
            {seg.text}
          </strong>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  );
}
