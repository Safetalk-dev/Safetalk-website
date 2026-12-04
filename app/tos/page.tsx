import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Terms of Service — SafeTalk",
  description:
    "The rules for using SafeTalk: eligibility, accounts, sessions, payments, listener conduct, and the limits of the service.",
};

export default function TermsOfServicePage() {
  return (
    <PageShell>
      <LegalPage
        eyebrow="Terms"
        title="Terms of Service"
        intro="These terms govern your use of the SafeTalk app and website. By using SafeTalk, you agree to them."
        effective="July 14, 2026"
        updated="December 4, 2026"
      >
        <LegalSection id="the-service" title="1. The service">
          <p>
            SafeTalk connects people seeking emotional support (“Seekers”) with peer listeners and
            licensed counselors (“Listeners”). The app supports anonymous, encrypted sessions by
            messaging, voice call, or video call, and handles the matching and payment around them.
          </p>
          <p>
            <strong className="font-medium text-ink">
              SafeTalk is not a crisis or emergency service.
            </strong>{" "}
            If you are in immediate danger or need emergency care, contact your local emergency
            services or a crisis line. The current list is on our{" "}
            <Link className="text-ink underline decoration-line underline-offset-4" href="/#crisis">
              crisis lines
            </Link>{" "}
            section.
          </p>
        </LegalSection>

        <LegalSection id="eligibility" title="2. Eligibility">
          <p>
            You must be at least 18 years old to use SafeTalk. By creating an account, you confirm
            that you meet this requirement and that the information you provide is accurate.
          </p>
        </LegalSection>

        <LegalSection id="accounts" title="3. Your account">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              You sign in with Google or with an email address and password. Authentication is
              handled by Firebase.
            </li>
            <li>You are responsible for keeping your sign-in details secure and private.</li>
            <li>Do not share your account or let someone else use it as their own.</li>
            <li>
              Tell us promptly at{" "}
              <a
                className="text-ink underline decoration-line underline-offset-4"
                href="mailto:support@safetalk.app"
              >
                support@safetalk.app
              </a>{" "}
              if you think someone else has accessed your account.
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="sessions-and-payments" title="4. Sessions and payments">
          <p>
            <strong className="font-medium text-ink">Price.</strong> A standard session costs ₹150
            (Indian Rupees), whichever mode you choose: messaging for 10 minutes, voice for 10
            minutes, or video for 7 minutes. The full breakdown is on the{" "}
            <a className="text-ink underline decoration-line underline-offset-4" href="/pricing">
              pricing page
            </a>
            .
          </p>
          <p>
            <strong className="font-medium text-ink">Payment.</strong> Payments are processed by
            Razorpay. The amount is shown before you pay. There is no subscription and no automatic
            renewal.
          </p>
          <p>
            <strong className="font-medium text-ink">Refunds.</strong> Transactions are final.
            Refunds may be issued at our discretion when a technical failure prevented a paid
            session from being established. Write to{" "}
            <a
              className="text-ink underline decoration-line underline-offset-4"
              href="mailto:support@safetalk.app"
            >
              support@safetalk.app
            </a>{" "}
            with the payment reference.
          </p>
          <p>
            <strong className="font-medium text-ink">Anonymity.</strong> Seekers receive a
            temporary, randomized name during a session. Your real identity is not shown to the
            Listener.
          </p>
          <p>
            <strong className="font-medium text-ink">Session data.</strong> Conversations are not
            stored as a permanent chat log and are cleared when the session ends. Counselor case
            notes are encrypted locally on the counselor’s device and are not accessible to
            SafeTalk.
          </p>
        </LegalSection>

        <LegalSection id="listeners-and-counselors" title="5. Listeners and counselors">
          <p>
            Peer listeners provide emotional support and active listening. They are not licensed
            mental health professionals and do not provide diagnoses, treatment plans, or medical
            advice.
          </p>
          <p>
            Licensed counselors must provide valid clinical credentials for verification, such as an
            LCSW, LPC, or the equivalent in their jurisdiction. They are responsible for maintaining
            their license and professional standards.
          </p>
          <p>
            Listeners are paid per completed session through the listener dashboard. Payout rates and
            schedules are shown there. We may change those rates with 30 days’ written notice.
          </p>
        </LegalSection>

        <LegalSection id="acceptable-use" title="6. Acceptable use">
          <p>You agree not to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>use SafeTalk for an illegal or unauthorized purpose;</li>
            <li>harass, threaten, or abuse another person;</li>
            <li>share explicit, violent, or harmful content;</li>
            <li>try to identify or de-anonymize another user;</li>
            <li>circumvent the app’s security, matching, or encryption systems;</li>
            <li>offer unlicensed medical diagnoses or treatment;</li>
            <li>create multiple accounts or impersonate someone else; or</li>
            <li>reverse-engineer, decompile, or disassemble the app.</li>
          </ul>
        </LegalSection>

        <LegalSection id="intellectual-property" title="7. Content and intellectual property">
          <p>
            The SafeTalk name, interface, design, code, encryption systems, and matching software are
            owned by SafeTalk. You may not copy, modify, distribute, or create derivative works from
            them without our written permission.
          </p>
          <p>
            You keep ownership of what you write in a session. You give us only the limited
            permission needed to transmit and display it to the other person for the length of that
            session.
          </p>
        </LegalSection>

        <LegalSection id="no-medical-advice" title="8. No medical advice">
          <p>
            SafeTalk is not a substitute for emergency care, psychiatric treatment, or the advice of
            a qualified professional. A peer listener cannot diagnose a condition or prescribe
            treatment. If you need clinical care, please contact a licensed provider or emergency
            service.
          </p>
        </LegalSection>

        <LegalSection id="limitation-of-liability" title="9. Limitation of liability">
          <p>
            SafeTalk is provided “as is” without warranties of any kind. We do not guarantee that a
            listener will be available at a particular time, that a session will produce a particular
            outcome, or that the service will be uninterrupted or error-free.
          </p>
          <p>
            To the maximum extent permitted by law, SafeTalk is not liable for indirect, incidental,
            special, or consequential damages arising from your use of the app.
          </p>
        </LegalSection>

        <LegalSection id="indemnity" title="10. Indemnity">
          <p>
            You agree to indemnify and hold harmless SafeTalk, its officers, directors, and employees
            from claims, damages, or expenses arising from your use of the app or your violation of
            these terms.
          </p>
        </LegalSection>

        <LegalSection id="privacy" title="11. Privacy">
          <p>
            Our{" "}
            <a className="text-ink underline decoration-line underline-offset-4" href="/privacy">
              Privacy Policy
            </a>{" "}
            explains what information we collect and how it is handled. By using SafeTalk, you
            consent to that processing.
          </p>
        </LegalSection>

        <LegalSection id="termination" title="12. Suspension and termination">
          <p>
            We may suspend or terminate an account, with or without notice, for a violation of these
            terms or conduct we reasonably believe is harmful to the platform or its users. You may
            stop using the service at any time and ask us to delete your account.
          </p>
        </LegalSection>

        <LegalSection id="disputes" title="13. Dispute resolution">
          <p>
            Disputes arising from these terms are resolved through binding arbitration under the
            Arbitration and Conciliation Act, 1996 (India). The seat of arbitration will be
            determined when a dispute is filed.
          </p>
        </LegalSection>

        <LegalSection id="governing-law" title="14. Governing law">
          <p>
            These terms are governed by the laws of India. Legal proceedings are subject to the
            exclusive jurisdiction of the courts in India.
          </p>
        </LegalSection>

        <LegalSection id="changes" title="15. Changes to these terms">
          <p>
            We may update these terms as the service changes. The new version will be posted here
            with a revised “Last updated” date. If the change is significant, we will also notify
            account holders in the app. Continued use after a change means you accept the revised
            terms.
          </p>
        </LegalSection>

        <LegalSection id="contact" title="16. Contact us">
          <p>
            Questions about these terms can go to{" "}
            <a
              className="text-ink underline decoration-line underline-offset-4"
              href="mailto:legal@safetalk.app"
            >
              legal@safetalk.app
            </a>{" "}
            with the subject line “Terms of Service Inquiry”.
          </p>
        </LegalSection>
      </LegalPage>
    </PageShell>
  );
}
