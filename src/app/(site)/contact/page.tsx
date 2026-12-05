import { Flash, PageIntro } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { publicBrand } from "@/lib/settings";

export const metadata = {
  title: "Contact",
  description: "Write to the Five Seen desk. Messages stay on this install.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const params = await searchParams;
  const brand = await publicBrand();
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Contact" title="Write to the daylight desk." lede={`Notes go to ${brand.supportEmail} on this install. Nothing is emailed out.`} />
      {params.sent ? <Flash saved="1" extra="The note is on the desk." /> : null}
      <div className="sheet">
        <ContactForm />
      </div>
      <p className="fine">Imran Ahmed · me@imrandev.bd · https://github.com/imranbru99</p>
    </article>
  );
}
