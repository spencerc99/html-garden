import { PlayProvider, usePeople, withSharedState } from "@playhtml/react";

// The page's shared stats. playhtml needs `window`, so load this module with
// `next/dynamic` and `ssr: false`.
export default function GardenStats() {
  return (
    <PlayProvider>
      <div id="stats">
        <ClickCount />
        <ActiveVisitorCount />
      </div>
    </PlayProvider>
  );
}

export function ActiveVisitorCount() {
  const { everyone } = usePeople();
  return <div className="visitorCount">{everyone.length} 🧑‍🌾</div>;
}

// Saved under "clickCount", the id the live site has always stored clicks under.
export const ClickCount = withSharedState(
  {
    id: "clickCount",
    defaultData: { clicks: 0 },
    onMount: ({ getData, setData }) => {
      const onClick = () => {
        setData({ clicks: getData().clicks + 1 });
      };
      document.addEventListener("click", onClick);
      return () => document.removeEventListener("click", onClick);
    },
  },
  ({ data }) => <div id="clickCount">{data.clicks} 💧</div>
);
