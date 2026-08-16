import { SubChrome } from "@/components/SubChrome";

export default function Page() {
  return (
    <SubChrome locale="en">
      <h1>Get CHATA</h1>
      <div className="prose">
        <p>Digital field book · €9.99 / 249 Kč</p>
        <p>
          Set NEXT_PUBLIC_PAYMENT_LINK to Stripe, Lemon Squeezy, or Gumroad. Until then, print the
          manuscript from /playbook/ after you hide that route from the public.
        </p>
      </div>
    </SubChrome>
  );
}
