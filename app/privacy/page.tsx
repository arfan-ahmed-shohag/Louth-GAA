import type { Metadata } from "next";
import { TextPage } from "@/components/text-page";
import { contact } from "@/data/site";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy">
      <p>
        This site does not ask you to create an account, and it does not use analytics or
        advertising.
      </p>
      <h2>Sponsorship form</h2>
      <p>
        The sponsorship form is a design preview. What you type stays in your browser and is not
        sent or saved.
      </p>
      <h2>Maps and other websites</h2>
      <p>
        Club maps load from Google Maps when you open a club, so Google receives your IP address. Links to tickets, membership, the shop, sponsors and social media take you to
        sites with their own privacy policies.
      </p>
      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${contact.secretary}`}>{contact.secretary}</a>.
      </p>
    </TextPage>
  );
}
