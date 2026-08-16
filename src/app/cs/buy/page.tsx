import { SubChrome } from "@/components/SubChrome";

export default function Page() {
  return (
    <SubChrome locale="cs">
      <h1>Koupit CHATA</h1>
      <div className="prose">
        <p>Digitální kniha · 249 Kč / €9.99</p>
        <p>
          Do NEXT_PUBLIC_PAYMENT_LINK vložte Stripe, Lemon Squeezy nebo Gumroad. Do té doby tiskněte
          rukopis z /playbook/ a tu cestu později schovejte.
        </p>
      </div>
    </SubChrome>
  );
}
