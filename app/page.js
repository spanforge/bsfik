import HomePage from "@/components/home-page";

export default function Page() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bala Srinivasan Foundation for Indic Knowledge",
    alternateName: "BSFIK",
    url: "https://bsfik.org",
    email: "sriram@sriramadvisory.com",
    telephone: "+91-93422-29420",
    foundingLocation: { "@type": "Place", name: "Chennai, India" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <HomePage />
    </>
  );
}
