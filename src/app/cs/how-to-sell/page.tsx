import { SubChrome } from "@/components/SubChrome";

export default function Page() {
  return (
    <SubChrome locale="cs">
      <h1>Co potřebujete k prodeji</h1>
      <div className="prose">
        <p>
          moneyincheck.org funguje jako světlý editorský objekt: obří písmo, jedna fotka na titulu,
          mřížka, rukopis, polaroidy. CHATA bere to řemeslo pro jiný produkt — českou chatu — který
          Češi opravdu darují a expati čtou.
        </p>
        <p>1. Vaše jméno. 2. Platební odkaz. 3. Schovat /playbook. 4. Doména. 5. IČO, pokud prodáváte z Česka.</p>
      </div>
    </SubChrome>
  );
}
