import { SubChrome } from "@/components/SubChrome";

export default function Page() {
  return (
    <SubChrome locale="en">
      <p style={{ fontSize: "1.4rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>Chapter 1</p>
      <h1>The wrong Friday</h1>
      <div className="prose">
        <p>
          The first mistake is not that you packed too much. The first mistake is thinking the cabin
          is a smaller apartment with trees.
        </p>
        <p>
          A chata is a set of rules. Water is not infinite. The stove is not a mood. Dark arrives
          earlier than your phone admits. The neighbor is not a concierge. If you bring the city
          with you — the laptop, the playlist, the need to be entertained — you have not left. You
          have only changed the wallpaper.
        </p>
        <p>
          Rule one: <em>arrive before you need anything.</em> Chop, fill, light, then sit. Rule two:
          a table with bread and one pot is a feast if nobody is performing. Rule three: Sunday is
          for returning slower than you left. That is the whole book, and also not.
        </p>
      </div>
    </SubChrome>
  );
}
