import type { Metadata } from "next";
import React from "react";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Privacy Policy — SafeTalk",
  description:
    "What SafeTalk collects, how session data is protected, which third parties are involved, and how to exercise your data rights.",
};

const THIRD_PARTIES = [
  {
    service: "Firebase (Google)",
    purpose: "Authentication, database, cloud functions, push notifications",
    href: "https://firebase.google.com/support/privacy",
  },
  {
    service: "Agora",
    purpose: "Real-time voice and video communication",
    href: "https://www.agora.io/en/privacy-policy/",
  },
  {
    service: "Razorpay",
    purpose: "Session payments and listener payouts",
    href: "https://razorpay.com/privacy/",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <LegalPage
        eyebrow="Privacy"
        title="Privacy Policy"
        intro="SafeTalk is built to keep a conversation between the two people in it. This policy explains what we collect, why we need it, and what is removed when a session ends."
        effective="July 14, 2026"
        updated="December 4, 2026"
      >
        <LegalSection id="information-we-collect" title="1. Information we collect">
          <p>
            <strong className="font-medium text-ink">Account information.</strong> When you create an
            account, we collect the email address you sign in with. Authentication is handled by
            Firebase using Google Sign-In or an email and password. SafeTalk does not store your
            password.
          </p>
          <p>
            <strong className="font-medium text-ink">Session metadata.</strong> We keep minimal
            records needed to run and pay for a session: start and end times, the session mode
            (messaging, voice, or video), payment transaction identifiers, and the device token used
            to deliver push notifications.
          </p>
          <p>
            <strong className="font-medium text-ink">Anonymous monikers.</strong> Seekers are given a
            temporary, randomized name such as “Mist Pebble”. Your real identity is not shown to the
            other person during a session.
          </p>
          <p>
            <strong className="font-medium text-ink">Payment information.</strong> Payments are
            processed by Razorpay, a PCI-DSS compliant payment gateway. SafeTalk does not receive or
            store your card number, UPI ID, or bank details.
          </p>
          <p>
            <strong className="font-medium text-ink">Counselor case notes.</strong> Counselors may keep
            notes inside the app. Those notes are encrypted on the counselor’s device with
            AES-GCM-256, unlocked by a PIN-derived key, and are never sent to SafeTalk in readable
            form.
          </p>
          <p>
            <strong className="font-medium text-ink">This website.</strong> The website does not
            require an account and does not set advertising cookies. Your light or dark theme choice
            is stored in your browser’s local storage and is not sent to us.
          </p>
        </LegalSection>

        <LegalSection id="how-we-use-information" title="2. How we use your information">
          <p>We use the information described above only to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>authenticate you and keep your account secure;</li>
            <li>match a seeker with an available listener or counselor;</li>
            <li>process session payments and listener payouts;</li>
            <li>deliver push notifications about sessions and messages; and</li>
            <li>maintain accurate payout ledgers and financial records.</li>
          </ul>
          <p>
            We do not use your information for advertising, marketing profiles, or sale to third
            parties.
          </p>
        </LegalSection>

        <LegalSection id="encryption-and-security" title="3. Encryption and security">
          <p>
            The local vault uses PBKDF2 HMAC-SHA256 with 50,000 iterations and a 256-bit
            cryptographic salt to derive its key. Data is encrypted with AES-GCM-256 using unique
            96-bit nonces and 128-bit authentication tags.
          </p>
          <p>
            Decrypted data is held in volatile memory and wiped when the vault is locked or the
            session ends. Session conversations are not kept as a permanent chat log.
          </p>
          <p>
            No system is perfect. If you believe you have found a security problem, write to{" "}
            <a
              className="text-ink underline decoration-line underline-offset-4"
              href="mailto:security@safetalk.app"
            >
              security@safetalk.app
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection id="third-parties" title="4. Third-party services">
          <p>SafeTalk relies on these providers to operate the service:</p>
          <div className="overflow-x-auto">
            <table className="mt-2 w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="py-2 pr-4 font-medium text-ink">
                    Service
                  </th>
                  <th scope="col" className="py-2 pr-4 font-medium text-ink">
                    Purpose
                  </th>
                  <th scope="col" className="py-2 font-medium text-ink">
                    Privacy policy
                  </th>
                </tr>
              </thead>
              <tbody>
                {THIRD_PARTIES.map((party) => (
                  <tr key={party.service} className="border-b border-line align-top">
                    <td className="py-3 pr-4 text-ink">{party.service}</td>
                    <td className="py-3 pr-4">{party.purpose}</td>
                    <td className="py-3">
                      <a
                        className="text-ink underline decoration-line underline-offset-4"
                        href={party.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Read
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </LegalSection>

        <LegalSection id="retention" title="5. Data retention">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Session messages:</strong> removed when the
              session ends.
            </li>
            <li>
              <strong className="font-medium text-ink">Account data:</strong> retained while your
              account is active, and removed after a verified deletion request.
            </li>
            <li>
              <strong className="font-medium text-ink">Payment records:</strong> retained for five
              years where required by applicable financial regulations.
            </li>
            <li>
              <strong className="font-medium text-ink">Encrypted vault notes:</strong> stored only on
              the counselor’s device. SafeTalk has no access to them.
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="your-rights" title="6. Your rights">
          <p>You can ask us to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>confirm what account information we hold about you;</li>
            <li>provide a copy of that information;</li>
            <li>delete your account and associated data; or</li>
            <li>withdraw consent for processing that relies on consent.</li>
          </ul>
          <p>
            Write to{" "}
            <a
              className="text-ink underline decoration-line underline-offset-4"
              href="mailto:privacy@safetalk.app"
            >
              privacy@safetalk.app
            </a>
            . Some payment records may be kept after deletion where the law requires it.
          </p>
        </LegalSection>

        <LegalSection id="children" title="7. Children’s privacy">
          <p>
            SafeTalk is not intended for anyone under 18. We do not knowingly collect personal
            information from minors. If we learn that a minor has created an account, we will remove
            the account and its data.
          </p>
        </LegalSection>

        <LegalSection id="changes" title="8. Changes to this policy">
          <p>
            We may update this policy as the service changes. The new version will be posted here
            with a revised “Last updated” date. If the change is significant, we will also notify
            account holders in the app.
          </p>
        </LegalSection>

        <LegalSection id="contact" title="9. Contact us">
          <p>
            Questions about this policy or your data can go to{" "}
            <a
              className="text-ink underline decoration-line underline-offset-4"
              href="mailto:privacy@safetalk.app"
            >
              privacy@safetalk.app
            </a>{" "}
            with the subject line “Privacy Policy Inquiry”.
          </p>
          <p>
            Our{" "}
            <a className="text-ink underline decoration-line underline-offset-4" href="/tos">
              Terms of Service
            </a>{" "}
            and{" "}
            <a className="text-ink underline decoration-line underline-offset-4" href="/pricing">
              pricing
            </a>{" "}
            explain the rest of the arrangement.
          </p>
        </LegalSection>
      </LegalPage>
    </PageShell>
  );
}
