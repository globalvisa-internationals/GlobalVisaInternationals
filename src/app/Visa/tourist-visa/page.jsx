import styles from "./TouristVisa.module.css";
import { Archivo_Black, DM_Sans } from "next/font/google";
import { ReviewSchema } from "@/Components/ReviewSchema";
import ReviewCarousel from "@/Components/ReviewCarousel";
import VisaForm from "@/Components/VisaForm";

const displayFont = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Tourist Visa Assistance: Canada, USA, UK, Schengen & More | Global Visa Internationals",
  description: "Apply for tourist visas with Global Visa Internationals. Get expert guidance for Schengen, Canada, USA, UK, Australia, Dubai, Singapore, and New Zealand visas. Learn requirements, documents, fees, and travel tips.",
  keywords: "tourist visa, apply tourist visa India, Canada tourist visa, USA tourist visa, UK tourist visa, Schengen visa, Australia tourist visa, Dubai tourist visa, Singapore tourist visa, New Zealand tourist visa, visa consultants, visa requirements, visa documents, visa fees",
  robots: "index, follow",

  // Canonical URL
  alternates: {
    canonical: "https://www.globalvisainternationals.com/Visa/tourist-visa",
  },

  // Open Graph Metadata
  openGraph: {
    title: "Tourist Visa Assistance: Canada, USA, UK, Schengen & More",
    description: "Global Visa Internationals helps Indian travelers apply for tourist visas worldwide – including Schengen, Canada, USA, UK, Australia, Dubai, Singapore, and New Zealand. Expert help on requirements, documents, and fees.",
    url: "https://www.globalvisainternationals.com/Visa/tourist-visa",
    siteName: "Global Visa Internationals",
    images: [
      {
        url: "https://www.globalvisainternationals.com/visa-banner/Tourist-Visa-Assistance-Banner.webp",
        width: 1200,
        height: 630,
        alt: "Tourist Visa Assistance Banner",
      },
    ],
    type: "website",
    locale: "en_IN",
    // Add additional optional properties
    countryName: "India",
  },

  // Twitter Metadata
  twitter: {
    card: "summary_large_image",
    site: "@GLOBALVISA1505",
    title: "Tourist Visa Assistance: Canada, USA, UK, Schengen & More",
    description: "Plan your trip with confidence. Apply for tourist visas (Schengen, Canada, USA, UK, Australia, Dubai, Singapore, New Zealand) with Global Visa Internationals – expert guidance for documents, fees, and approvals.",
    images: ["https://www.globalvisainternationals.com/visa-banner/Tourist-Visa-Assistance-Banner.webp"],
    creator: "@GLOBALVISA1505",
  },

  // Additional Metadata
  authors: [{ name: "Global Visa Internationals" }],
  publisher: "Global Visa Internationals",
  category: "Travel & Tourism",

  // Viewport is automatically added by Next.js, but you can configure it in layout.tsx

  // Other metadata
  other: {
    // Geo & Location Metadata
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "ICBM": "12.9716,77.5946",

    // Mobile SEO
    "theme-color": "#ffffff",
    "format-detection": "telephone=no",

    // Additional SEO Meta Tags
    "application-name": "Global Visa Internationals",
    "generator": "Next.js",
    "referrer": "origin-when-cross-origin",

    // Verification (if needed)
    // "google-site-verification": "your-verification-code",
    // "yandex-verification": "your-verification-code",
    // "msvalidate.01": "your-verification-code",
  },
};

const PHONE_DISPLAY = "+91-7022213466";
const PHONE_LINK = "tel:+917022213466";
const WHATSAPP_LINK = "https://wa.me/917022213466";
const EMAIL = "operations@globalvisainternationals.com";

const destinations = [
  { code: "JFK", name: "United States", visa: "B1/B2 visa", text: "Visit family, explore national parks, or experience the American dream. We handle tourist and business visitor visas with high success rates." },
  { code: "LHR", name: "United Kingdom", visa: "Standard Visitor visa", text: "Explore historic landmarks, royal palaces, and vibrant cities. Visitor visa processing with expert documentation support." },
  { code: "YYZ", name: "Canada", visa: "Visitor visa", text: "Experience stunning landscapes and multicultural cities. Visitor visa applications handled professionally." },
  { code: "SYD", name: "Australia", visa: "Visitor visa (subclass 600)", text: "Discover the Land Down Under with our expertise in tourism and family visit applications." },
  { code: "CDG", name: "Schengen countries", visa: "Schengen tourist visa", text: "Access 29 European countries with one visa. We handle applications for all member states." },
  { code: "DXB", name: "UAE (Dubai)", visa: "Tourist visa", text: "Experience luxury and innovation in the Middle East. Visa processing for Dubai and all UAE emirates." },
  { code: "SIN", name: "Singapore", visa: "Tourist visa", text: "Visit Asia’s most modern city-state. Quick processing for tourist visas and electronic travel authorizations." },
  { code: "NRT", name: "Japan", visa: "Temporary visitor visa", text: "Explore ancient traditions and cutting-edge technology, with complete application support." },
  { code: "BKK", name: "Thailand", visa: "Tourist visa or exemption", text: "Discover tropical paradise and rich cultural heritage. Tourist visa and visa exemption guidance." },
  { code: "AKL", name: "New Zealand", visa: "Visitor visa", text: "Experience breathtaking natural beauty. Processing for tourism and family visits." },
  { code: "JNB", name: "South Africa", visa: "Tourist visa", text: "Safari adventures and stunning coastlines await. Tourist visa assistance for your trip." },
];

const services = [
  { title: "Documentation support", items: ["Document checklist preparation", "Application form assistance", "Cover letter drafting", "Travel itinerary planning", "Financial documentation review", "Supporting document verification"] },
  { title: "Application processing", items: ["Application form completion", "Embassy appointment booking", "Biometric scheduling", "Fee payment guidance", "Application tracking", "Status updates and follow-ups"] },
  { title: "Interview preparation", items: ["Mock interview sessions", "Common question preparation", "Confidence building techniques", "Embassy protocol guidance", "Do’s and don’ts briefing", "Country-specific tips"] },
  { title: "Travel planning", items: ["Trip itinerary suggestions", "Hotel booking guidance", "Travel insurance advice", "Flight reservation tips", "Local contact arrangements", "Travel tips and recommendations"] },
  { title: "Family visas", items: ["Group visa applications", "Family reunion visas", "Minor travel documentation", "Spouse and dependent visas", "Multi-generational travel support", "Family invitation letters"] },
  { title: "Extension and renewal", items: ["Extension application support", "Visa renewal processing", "Change of status guidance", "Multiple entry visa assistance", "Long-stay visa consultation", "Overstay resolution support"] },
];

const steps = [
  { title: "Free consultation", text: "Contact us for a complimentary assessment of your travel plans and visa requirements." },
  { title: "Documentation", text: "We give you a customized checklist and help you gather every necessary document." },
  { title: "Application preparation", text: "Our experts prepare your application carefully to improve your approval chances." },
  { title: "Submission and follow-up", text: "We submit your application, track its progress, and keep you informed." },
  { title: "Visa decision and briefing", text: "Once your visa is approved, we give you a pre-departure briefing. You’re ready to travel." },
];

const requirements = [
  { title: "Valid passport", text: "At least 6 months’ validity beyond your intended stay, with enough blank pages." },
  { title: "Application form", text: "Completed visa application form with accurate information and recent photographs." },
  { title: "Financial proof", text: "Bank statements, employment letters, or sponsorship documents showing sufficient funds." },
  { title: "Travel itinerary", text: "Flight reservations, hotel bookings, and detailed plans for your trip." },
  { title: "Travel insurance", text: "Travel medical insurance covering your entire stay (required for many countries)." },
  { title: "Supporting documents", text: "Employment verification, leave approval, property ownership, or family ties documents." },
];

const benefits = [
  { title: "High success rate", text: "98% visa approval rate, backed by years of expertise." },
  { title: "Fast processing", text: "Expedited services for urgent travel needs, with priority handling." },
  { title: "Expert guidance", text: "Experienced consultants with in-depth knowledge of immigration rules." },
  { title: "Secure process", text: "Confidential handling of your documents with complete data protection." },
  { title: "Personal support", text: "A dedicated consultant on your case from start to finish." },
  { title: "Global reach", text: "Visa services for 180+ countries, with embassy relationships worldwide." },
];

const testimonials = [
  { quote: "Global Visa Internationals made my Europe trip possible! Their team handled everything professionally, and I got my Schengen visa within 2 weeks. Highly recommended!", author: "Priya Sharma, Mumbai" },
  { quote: "I was worried about my US tourist visa application, but the consultants guided me through every step. The interview preparation was excellent. Thank you for making my dream vacation happen!", author: "Rajesh Kumar, Delhi" },
  { quote: "Professional, efficient, and supportive. They helped our entire family get visas for Canada. The process was smooth, and we felt confident throughout. Worth every penny!", author: "Meena Patel, Ahmedabad" },
];

// Used for both the visible FAQ and the FAQ structured data, so they always match.
const faqs = [
  { q: "How long does it take to process a tourist visa?", a: "Processing times vary by country, ranging from 3-5 business days to 4-6 weeks. We provide accurate timelines for your destination and offer expedited services where available." },
  { q: "How long does it take to get a Schengen tourist visa from India?", a: "On average, a Schengen tourist visa from India takes 15 to 21 working days after submission, depending on the embassy and travel season." },
  { q: "What documents are required for a tourist visa?", a: "The basic documents include a valid passport, recent photographs, travel itinerary, proof of funds, employment proof, and accommodation details. Requirements may vary by country." },
  { q: "What is your success rate for visa applications?", a: "We maintain a success rate of over 95% across all tourist visa categories. Careful documentation and application preparation improve your chances of approval." },
  { q: "Can you help if my visa was previously rejected?", a: "Yes. We handle reapplication cases. Our team will review your previous refusal, address the issues, and build a stronger application." },
  { q: "Do you assist with visa interview preparation?", a: "Yes, for USA, UK, and Canada visas we provide mock interview preparation, guidance, and practice sessions." },
  { q: "Do I need to visit your office in person?", a: "Not necessarily. We welcome in-person consultations, and we also offer video consultations, digital document submission, and remote application support." },
  { q: "What if my travel plans are urgent?", a: "We offer expedited visa services for urgent travel. Contact us immediately and we’ll assess what fast-track options are available." },
  { q: "How much do your services cost?", a: "Our fees depend on the destination and service level. Consultancy fees do not include embassy visa fees, except in some cases such as Singapore visas, where the visa fee is bundled. We give you a clear breakdown before starting your application." },
];

const pageUrl = metadata.alternates.canonical;

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.globalvisainternationals.com" },
      { "@type": "ListItem", position: 2, name: "Tourist Visa", item: pageUrl },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Global Visa Internationals",
    url: "https://www.globalvisainternationals.com",
    logo: "https://www.globalvisainternationals.com/gvilogo.png",
    description: "Global Visa Internationals is a travel visa consultancy in Bangalore. We assist with Tourist, Visitor, and Business visas for Canada, USA, UK, Schengen, Australia, Dubai, Singapore, New Zealand, and more.",
    telephone: PHONE_DISPLAY,
    address: {
      "@type": "PostalAddress",
      streetAddress: "137 Brigade Road",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560025",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 12.9716, longitude: 77.5946 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/globalvisainternationals/",
      "https://www.instagram.com/globalvisa_internationals/",
      "https://www.linkedin.com/company/global-visa-internationals/",
      "https://x.com/GLOBALVISA1505",
      "https://www.youtube.com/@globalVisaInternationals",
      "https://www.google.com/maps/place/Global+Visa+Internationals",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

export default function TouristVisaPage() {
  return (
    <div className={`${displayFont.variable} ${bodyFont.variable} ${styles.page}`}>
      {jsonLd.map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <header className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroTop}>
            <h1>Tourist &amp; Visitor Visa Services</h1>
            <div>
              <p>Your gateway to exploring the world with confidence. We check your documents, prepare your application, and follow it through to a decision.</p>
              <div className={styles.actions}>
                <a className={styles.btnPrimary} href="#enquiry">Start your enquiry</a>
                <a className={styles.btnGhost} href={PHONE_LINK}>Call {PHONE_DISPLAY}</a>
              </div>
            </div>
          </div>

          <section className={styles.board} aria-labelledby="destinations-title">
            <div className={styles.boardHead}>
              <h2 id="destinations-title">Popular tourist visa destinations</h2>
              <p>We process visitor visas worldwide. These are among our most requested.</p>
            </div>
            <ul>
              {destinations.map((d, i) => (
                <li key={d.code} className={styles.boardRow}>
                  <span className={styles.code} style={{ "--row": i }} aria-hidden="true">{d.code}</span>
                  <div className={styles.place}>
                    <h3>{d.name}</h3>
                    <span>{d.visa}</span>
                  </div>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
            <p className={styles.boardFoot}>
              Going somewhere else? We cover 170+ more countries. <a href="#enquiry">Ask about your destination</a>
            </p>
          </section>
        </div>
      </header>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <h2>Turn your travel plans into boarding passes</h2>
          <div className={styles.prose}>
            <p>Planning a holiday or visiting loved ones abroad? Global Visa Internationals helps you get your tourist or visitor visa with expert guidance and support at every stage.</p>
            <p>Whether you want to explore historic European cities, experience Asian cultures, go on an African safari, or visit family across continents, our visa specialists know the immigration requirements of more than 180 countries.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.white}`}>
        <div className={styles.wrap}>
          <h2>What we do for you</h2>
          <div className={styles.services}>
            {services.map((s) => (
              <div key={s.title} className={styles.service}>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2>Your route to a visa, in five steps</h2>
          <ol className={styles.route}>
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.white}`}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <h2>Documents you&rsquo;ll usually need</h2>
            <p className={styles.lead}>Requirements vary by country. Tick what you already have, and we&rsquo;ll give you the exact checklist for your destination.</p>
          </div>
          <form className={styles.checklist}>
            {requirements.map((r) => (
              <label key={r.title}>
                <input type="checkbox" />
                <span>
                  <strong>{r.title}</strong>
                  {r.text}
                </span>
              </label>
            ))}
            <div className={styles.checkFoot}>
              <p>Documents ready: <span className={styles.count} /> of {requirements.length}</p>
              <button type="reset">Clear ticks</button>
            </div>
          </form>
        </div>
      </section>

      <section className={`${styles.section} ${styles.why}`}>
        <div className={styles.wrap}>
          <h2>Why choose Global Visa Internationals?</h2>
          <dl className={styles.benefits}>
            {benefits.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2>What our clients say</h2>
          <div className={styles.testimonials}>
            {testimonials.map((t) => (
              <figure key={t.author}>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>{t.author}</figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.reviews}>
            <ReviewSchema />
            <ReviewCarousel />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.white}`}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <h2>Frequently asked questions</h2>
          <div className={styles.faqs}>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className={`${styles.section} ${styles.enquiry}`}>
        <div className={`${styles.wrap} ${styles.enquiryGrid}`}>
          <div>
            <h2>Ready to start your journey?</h2>
            <p className={styles.enquiryLead}>Book a free consultation. We&rsquo;ll handle the paperwork while you plan the itinerary.</p>
            <ul className={styles.contacts}>
              <li><span>Phone</span><a href={PHONE_LINK}>{PHONE_DISPLAY}</a></li>
              <li><span>WhatsApp, 24/7</span><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">Message {PHONE_DISPLAY}</a></li>
              <li><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL.split("@")[0]}@<wbr />{EMAIL.split("@")[1]}</a></li>
            </ul>
          </div>
          <div className={styles.formSection}>
            <VisaForm />
          </div>
        </div>
      </section>
    </div>
  );
}