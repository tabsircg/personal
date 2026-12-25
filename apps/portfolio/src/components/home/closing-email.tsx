import type { Child } from "hono/jsx";
import { CONTACT_EMAIL } from "@/lib/identity";
import { Letters } from "./letters";

interface ClosingEmailProps {
  loop: Child;
}

export function ClosingEmail({ loop }: ClosingEmailProps) {
  return (
    <div className="home__email">
      <button
        type="button"
        aria-label={`Copy ${CONTACT_EMAIL}`}
        data-email={CONTACT_EMAIL}
        data-cgd-goal="contact_email"
        data-cgd-goal-source="footer_copy"
      >
        {loop}
        <span className="home__address" aria-hidden="true">
          <Letters text={CONTACT_EMAIL} />
        </span>
        <span className="home__copied" aria-hidden="true" hidden>
          <Letters text="Copied" />
        </span>
      </button>
      <span className="home__spoken" role="status" />
    </div>
  );
}
