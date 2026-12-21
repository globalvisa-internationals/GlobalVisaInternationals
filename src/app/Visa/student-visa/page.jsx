import Link from "next/link";
import styles from "./StudentVisa.module.css";
import { Archivo_Black, DM_Sans } from "next/font/google";
import { ReviewSchema } from "@/Components/ReviewSchema";
import ReviewCarousel from "@/Components/ReviewCarousel";
import VisaForm from "@/Components/VisaForm";

const displayFont = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

const SITE = "https://www.globalvisainternationals.com";
const PAGE_URL = `${SITE}/Visa/student-visa`;
const TITLE = "Student Visa Consultants in Bangalore | Global Visa";
const DESCRIPTION =
  "Student visa help in Bangalore for the USA, UK, Canada, Australia, Germany, New Zealand, Ireland and France. Compare fees, funds and work rules.";

// Update this date, and the figures below, each time you re-check the official sources.
const CHECKED_ISO = "2026-11-30";
const CHECKED_TEXT = "30 November 2026";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: "index, follow",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Global Visa Internationals",
    type: "website",
    locale: "en_IN",
    // Add a 1200x630 student visa banner here: images: [{ url, width, height, alt }]
  },
  twitter: { card: "summary", site: "@GLOBALVISA1505", title: TITLE, description: DESCRIPTION },
  other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru" },
};

const PHONE_DISPLAY = "+91-7022213466";
const PHONE_LINK = "tel:+917022213466";
const WHATSAPP_LINK = "https://wa.me/917022213466";
const EMAIL = "operations@globalvisainternationals.com";

const countries = [
  {
    id: "usa", code: "JFK", name: "United States", heading: "USA student visa (F-1)", visa: "F-1 or M-1 visa",
    summary: "Admission from an approved school, a Form I-20 and a visa interview.",
    fee: "US$185 visa fee, plus US$350 SEVIS fee (F-1)", funds: "Show you can meet the costs for your course", work: "Mainly on campus, under F-1 rules",
    details: [
      "Your route starts with a school certified to enrol international students. It issues Form I-20, you pay the SEVIS I-901 fee, and you then attend a visa interview.",
      "A new student visa can be issued up to 365 days before the course begins, but you can\u2019t enter the US on it more than 30 days before your start date. US fees and rules have been changing, so check for new charges before you pay.",
    ],
    source: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html", sourceName: "US Department of State",
  },
  {
    id: "uk", code: "LHR", name: "United Kingdom", heading: "UK student visa", visa: "Student visa",
    summary: "Built around your university\u2019s CAS and a 28-day funds rule.",
    fee: "\u00A3558, plus health surcharge of \u00A3776 a year", funds: "\u00A31,570 a month in London or \u00A31,203 outside it, for up to 9 months, plus course fees on your CAS", work: "Usually up to 20 hours a week in term; some visas allow less",
    details: [
      "You need a Confirmation of Acceptance for Studies (CAS). Where proof of funds applies, the money must stay in the account for 28 days in a row, ending no more than 31 days before you apply.",
      "From India you can apply up to 6 months before your course, and decisions usually take about 3 weeks. For most degrees, the Graduate visa lasts 2 years if you apply by 31 December 2026 and 18 months if you apply from 1 January 2027. Doctoral graduates get 3 years.",
    ],
    source: "https://www.gov.uk/student-visa", sourceName: "GOV.UK",
  },
  {
    id: "canada", code: "YYZ", name: "Canada", heading: "Canada study permit", visa: "Study permit",
    summary: "Most applicants also need a provincial attestation letter.",
    fee: "CAD 150", funds: "CAD 23,448 for living costs (one applicant, outside Quebec, from 1 September 2026), plus tuition and travel", work: "Up to 24 hours a week off campus in term, if eligible",
    details: [
      "Apply with a letter of acceptance from a designated learning institution. Most applicants need a provincial or territorial attestation letter. Quebec has its own certificate, the CAQ.",
      "Since 1 January 2026, master\u2019s and doctoral applicants at public institutions outside Quebec don\u2019t need an attestation letter.",
    ],
    source: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html", sourceName: "Government of Canada",
  },
  {
    id: "australia", code: "SYD", name: "Australia", heading: "Australia student visa (subclass 500)", visa: "Student visa (subclass 500)",
    summary: "Enrolment confirmation and student health cover come first.",
    fee: "AUD 2,500 for most applicants", funds: "Check the current amount with Home Affairs", work: "Up to 48 hours a fortnight while your course is in session",
    details: [
      "Before applying you\u2019ll need a Confirmation of Enrolment (CoE) and, unless exempt, Overseas Student Health Cover. You must also meet the student visa requirements and supply the evidence listed for your case.",
      "Rules on applying from inside Australia and on including family members changed on 2 October 2026. Check them if either applies to you.",
    ],
    source: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500", sourceName: "Department of Home Affairs",
  },
  {
    id: "germany", code: "FRA", name: "Germany", heading: "Germany student visa", visa: "National student visa",
    summary: "Plan early for the APS certificate and blocked account.",
    fee: "\u20AC75 (adults), plus service provider charge", funds: "\u20AC11,904 in a blocked account (up to \u20AC992 released a month)", work: "140 full days or 280 half days a year",
    details: [
      "Most applicants with Indian school or university qualifications need an APS certificate, although some are exempt. Start this early, because the visa application depends on it.",
      "The blocked account covers your first year of living costs. Private university and language course applicants also need to show their fee details and payment.",
    ],
    source: "https://india.diplo.de/in-en/service/2756350-2756350", sourceName: "German Missions in India",
  },
  {
    id: "new-zealand", code: "AKL", name: "New Zealand", heading: "New Zealand student visa", visa: "Fee Paying Student Visa",
    summary: "Show tuition payment and yearly living funds.",
    fee: "From NZD 850", funds: "NZD 20,000 a year for tertiary study, plus tuition and a ticket out", work: "Up to 25 hours a week in term, depending on visa conditions",
    details: [
      "You\u2019ll show that tuition is paid for one course or one year, whichever is shorter. A sponsor can cover living costs instead of your own funds.",
      "Immigration New Zealand reports deciding 80% of applications within 5 weeks, with longer waits likely from October to March. It advises applying at least 3 months before travel.",
    ],
    source: "https://www.immigration.govt.nz/visas/fee-paying-student-visa/", sourceName: "Immigration New Zealand",
  },
  {
    id: "ireland", code: "DUB", name: "Ireland", heading: "Ireland study visa", visa: "Long-stay study visa",
    summary: "Online application followed by original documents.",
    fee: "\u20AC60 single entry", funds: "\u20AC10,000 for a one-year course, with access to the same for each later year", work: "Stamp 2: 20 hours a week in term, 40 in set holiday periods",
    details: [
      "Apply online, then send your signed summary form and original documents to the listed office within 30 days. You can apply up to 3 months before travel.",
      "Allow about 8 weeks for a decision, and don\u2019t buy tickets until you have it. Holiday work periods are June to September and 15 December to 15 January.",
    ],
    source: "https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-visa-options/how-to-apply-for-long-term-study-visa/", sourceName: "Irish Immigration Service",
  },
  {
    id: "france", code: "CDG", name: "France", heading: "France student visa", visa: "Long-stay student visa (VLS-TS)",
    summary: "Complete the Etudes en France file before the visa form.",
    fee: "Check current visa and Campus France fees", funds: "\u20AC877.50 a month, from 1 August 2026", work: "Up to 964 hours a year",
    details: [
      "For long stays, you first create an Etudes en France file and attend an academic interview if asked. You then apply through France-Visas and book a VFS appointment.",
      "Apply at least 3 months before your intake. After arriving, validate the visa online within 3 months.",
    ],
    source: "https://www.inde.campusfrance.org/node/46", sourceName: "Campus France India",
  },
];

const services = [
  { title: "Planning your application", items: ["Check which visa fits your course", "Written checklist for your country", "Timeline worked back from your intake", "Fee breakdown before we start"] },
  { title: "Preparing your documents", items: ["Review of academic and language records", "Review of bank statements and sponsor papers", "Feedback on the statement you write", "Consistency check across all forms"] },
  { title: "Applying and following up", items: ["Application form guidance", "Appointment and biometrics booking", "Interview practice where one is required", "Pre-departure briefing"] },
];

const steps = [
  { title: "Secure admission", text: "Get your offer and the enrolment document your country asks for, such as an I-20, CAS or CoE." },
  { title: "Arrange funds", text: "Set up savings, a loan, sponsor papers or a blocked account early enough to meet holding periods." },
  { title: "Collect documents", text: "Gather academic, identity, language and health insurance records against your checklist." },
  { title: "Apply and attend", text: "Submit the form, pay the official fees, and attend biometrics or an interview if required." },
  { title: "Decision and travel", text: "Check the visa conditions, then plan accommodation, travel and any registration after arrival." },
];

const requirements = [
  { title: "Passport", text: "Valid for your planned stay, with blank pages." },
  { title: "Admission document", text: "Your offer plus the I-20, CAS, CoE or acceptance letter that applies." },
  { title: "Academic records", text: "Mark sheets, certificates and any transcripts your school asked for." },
  { title: "Language test result", text: "IELTS, TOEFL, PTE or another test, where your course or visa requires it." },
  { title: "Proof of funds", text: "Bank statements, loan sanction letter, scholarship or sponsor documents." },
  { title: "Statement of purpose", text: "Why this course, why this country, and how it fits your plans." },
  { title: "Insurance and health checks", text: "Health cover, surcharge payment or medical exam, depending on the country." },
];

const approach = [
  { title: "A checklist in writing", text: "You see what is needed for your country and course before collecting anything." },
  { title: "Clear fee breakdown", text: "We explain our charges and the official fees before we start your application." },
  { title: "Online or in person", text: "Meet us in Bengaluru, or use video calls and digital document submission." },
  { title: "Help after a refusal", text: "We review the refusal reasons with you before you decide whether to reapply." },
];

// Used for both the visible FAQ and the FAQ structured data, so they always match.
const faqs = [
  { q: "When should I start my student visa application?", a: "Start as soon as you shortlist courses, ideally six months or more before your intake. Funds holding periods, certificates such as the APS, and appointment queues can each add weeks." },
  { q: "How much money do I need to show for a student visa?", a: "It depends on the country, city, course length and who travels with you. The comparison table on this page lists current published living-cost amounts for several countries. Tuition is usually shown on top of them." },
  { q: "Can I use an education loan as proof of funds?", a: "Many countries accept education loans in some form, but the wording, lender and timing rules differ. Share your sanction letter with us so it can be checked against your destination\u2019s rules." },
  { q: "Can I work while studying abroad?", a: "Many student visas allow limited part-time work, with different caps during term and holidays. Check the conditions printed on your own visa, and don\u2019t rely on part-time earnings to pay tuition." },
  { q: "Do I need an English test for a student visa?", a: "Your university or the visa rules may ask for one. Accepted tests and minimum scores vary, so confirm them for your course before booking a test." },
  { q: "What should I do if my student visa is refused?", a: "Read the refusal notice carefully. Find out which requirement was not met and whether a review, appeal or fresh application is open to you. Reapplying with the same evidence rarely addresses the problem." },
  { q: "Can a consultant guarantee a student visa?", a: "No. The embassy or immigration authority makes every decision. A consultant can help you prepare a complete and accurate application." },
  { q: "Should my documents ever be adjusted to look stronger?", a: "No. False or altered documents can lead to refusal and long bans. Submit only genuine records and explain any gaps honestly." },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Student Visa", item: PAGE_URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    dateModified: CHECKED_ISO,
    about: {
      "@type": "Service",
      name: "Student visa assistance",
      areaServed: "IN",
      provider: {
        "@type": "TravelAgency",
        name: "Global Visa Internationals",
        url: SITE,
        telephone: PHONE_DISPLAY,
        address: { "@type": "PostalAddress", streetAddress: "137 Brigade Road", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560025", addressCountry: "IN" },
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export default function StudentVisaPage() {
  return (
    <div className={`${displayFont.variable} ${bodyFont.variable} ${styles.page}`}>
      {jsonLd.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}

      <header className={styles.hero}>
        <div className={styles.wrap}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Student visa</span>
          </nav>
          <div className={styles.heroTop}>
            <h1>Student Visa Consultants in Bangalore</h1>
            <div>
              <p>Planning to study abroad? We help you work out which documents and funds you need, prepare your application, and avoid last-minute gaps before your intake.</p>
              <div className={styles.actions}>
                <a className={styles.btnPrimary} href="#enquiry">Start your enquiry</a>
                <a className={styles.btnGhost} href={PHONE_LINK}>Call {PHONE_DISPLAY}</a>
              </div>
            </div>
          </div>

          <section className={styles.board} aria-labelledby="destinations-title">
            <div className={styles.boardHead}>
              <h2 id="destinations-title">Choose your study destination</h2>
              <p>Select a country to see how its student visa works.</p>
            </div>
            <ul>
              {countries.map((c, i) => (
                <li key={c.id} className={styles.boardRow}>
                  <span className={styles.code} style={{ "--row": i }} aria-hidden="true">{c.code}</span>
                  <div className={styles.place}>
                    <h3><a href={`#${c.id}`}>{c.name}</a></h3>
                    <span>{c.visa}</span>
                  </div>
                  <p>{c.summary}</p>
                </li>
              ))}
            </ul>
            <p className={styles.boardFoot}>
              Looking at another country? <a href="#enquiry">Ask about your destination</a>
            </p>
          </section>
        </div>
      </header>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <h2>Study abroad visa help, from offer letter to departure</h2>
          <div className={styles.prose}>
            <p>An admission offer is only the first half of the journey. The visa asks a separate set of questions: can you pay for the course and your living costs, do your records agree with each other, and does your study plan make sense?</p>
            <p>Each country asks them differently. Use this page to compare the main rules, then talk to us about your course, budget and intake date.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.white}`}>
        <div className={styles.wrap}>
          <h2>Compare student visa fees, funds and work hours</h2>
          <p className={styles.lead}>Official charges change often. These do not include tuition or our consultancy fee.</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <caption>Checked on {CHECKED_TEXT}. Exemptions and extra costs can apply. Confirm with the official source before you pay.</caption>
              <thead>
                <tr><th scope="col">Country</th><th scope="col">Official visa charges</th><th scope="col">Funds to show</th><th scope="col">Work during study</th></tr>
              </thead>
              <tbody>
                {countries.map((c) => (
                  <tr key={c.id}>
                    <th scope="row">{c.name}</th>
                    <td data-label="Official visa charges">{c.fee}</td>
                    <td data-label="Funds to show">{c.funds}</td>
                    <td data-label="Work during study">{c.work}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2>Student visa requirements by country</h2>
          <div className={styles.countries}>
            {countries.map((c) => (
              <article key={c.id} id={c.id} className={styles.country}>
                <h3>{c.heading}</h3>
                {c.details.map((text) => <p key={text}>{text}</p>)}
                <a href={c.source} target="_blank" rel="noopener noreferrer">Official guidance: {c.sourceName}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.white}`}>
        <div className={styles.wrap}>
          <h2>How we help students</h2>
          <div className={styles.services}>
            {services.map((s) => (
              <div key={s.title} className={styles.service}>
                <h3>{s.title}</h3>
                <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2>The student visa process in five steps</h2>
          <ol className={styles.route}>
            {steps.map((s) => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.white}`}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <h2>Student visa document checklist</h2>
            <p className={styles.lead}>A general starting list. Tick what you have, and ask us for the exact list for your country.</p>
          </div>
          <form className={styles.checklist}>
            {requirements.map((r) => (
              <label key={r.title}>
                <input type="checkbox" />
                <span><strong>{r.title}</strong>{r.text}</span>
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
          <h2>How we work with you</h2>
          <dl className={`${styles.benefits} ${styles.approach}`}>
            {approach.map((a) => (
              <div key={a.title}><dt>{a.title}</dt><dd>{a.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2>Reviews</h2>
          <div className={styles.reviews}>
            <ReviewSchema />
            <ReviewCarousel />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.white}`}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <h2>Student visa questions</h2>
            <p className={styles.related}>
              <Link href="/Visa/tourist-visa">Tourist visa for family visits</Link>
              <Link href="/pay-processing-fee">Pay your processing fee</Link>
            </p>
          </div>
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
            <h2>Talk to us about your intake</h2>
            <p className={styles.enquiryLead}>Book a free consultation. Tell us your country, course and start date.</p>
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