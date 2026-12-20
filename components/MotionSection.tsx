import { motionItems } from "@/data/motion";
import VideoSlot from "@/components/VideoSlot";

// Client motion pieces. Each one is a poster until tapped, so the page
// loads no video until the visitor asks for it.
export default function MotionSection({ limit }: { limit?: number }) {
  const items = limit ? motionItems.slice(0, limit) : motionItems;
  return (
    <div className="snap-row -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
      {items.map((item) => (
        <div key={item.id} className="w-[58%] shrink-0 snap-start sm:w-auto">
          <VideoSlot
            video={{ src: item.src, poster: item.poster, label: `${item.title}. ${item.kind}` }}
            sizes="(max-width: 640px) 58vw, 220px"
          />
        </div>
      ))}
    </div>
  );
}
