import { SubChrome } from "@/components/SubChrome";

export default function Page() {
  return (
    <SubChrome locale="cs">
      <p style={{ fontSize: "1.4rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>Kapitola 1</p>
      <h1>Špatný pátek</h1>
      <div className="prose">
        <p>První chyba není, že jste naložili moc. První chyba je myslet si, že chata je menší byt se stromy.</p>
        <p>
          Chata je soubor pravidel. Voda není nekonečná. Kamna nejsou nálada. Tma přijde dřív, než
          přizná telefon. Soused není concierge. Když si vezmete město s sebou — notebook, playlist,
          potřebu být baveni — neodešli jste. Jen jste vyměnili tapetu.
        </p>
        <p>
          Pravidlo jedna: <em>přijet dřív, než něco potřebujete.</em> Nasekat, natáhnout, zatopit,
          teprve potom sedět. Pravidlo dvě: stůl s chlebem a jedním hrncem je hostina, když nikdo
          nehraje divadlo. Pravidlo tři: neděle je na pomalejší návrat, než byl odjezd. To je celá
          kniha — a zároveň není.
        </p>
      </div>
    </SubChrome>
  );
}
