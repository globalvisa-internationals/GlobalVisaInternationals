import React from "react";
import styles from "./JobForm.module.css";
import CareerPageForm from "@/Components/CareerPageForm";

export const metadata = {
  title: "Careers at Global Visa Internationals | Join Our Team",
  description: "Explore career opportunities at Global Visa Internationals in Bengaluru. Apply for Visa Counselor and Visa Documentation Executive roles and build your career in the visa and immigration industry.",
  keywords: ["visa counselor jobs in Bangalore", "visa documentation executive jobs", "careers at Global Visa Internationals", "immigration consultant jobs", "freshers jobs in Bangalore"],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.globalvisainternationals.com/career" },
  openGraph: {
    title: "Careers at Global Visa Internationals | We're Hiring",
    description: "Join Global Visa Internationals in Bengaluru. Explore our current career opportunities and apply online.",
    url: "https://www.globalvisainternationals.com/career",
    siteName: "Global Visa Internationals",
    images: [{ url: "https://www.globalvisainternationals.com/hiring/gvi-hiring-banner.webp", width: 1200, height: 630, alt: "Careers at Global Visa Internationals" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@GLOBALVISA1505",
    title: "Careers at Global Visa Internationals",
    description: "Discover career opportunities with Global Visa Internationals in Bengaluru.",
    images: ["https://www.globalvisainternationals.com/hiring/gvi-hiring-banner.webp"],
  },
};

const roles = [
  {
    number: "01", type: "CLIENT RELATIONS", title: "Visa Counselor", subtitle: "Sales Executive",
    salary: "₹15,000 – ₹18,000",
    overview: "Help people take the next step towards their international goals. Guide applicants through visa requirements, understand their profiles and support them throughout their enquiry journey.",
    skills: [
      "Freshers can apply", "Excellent spoken and written English",
      "Comfortable with MS Word, Excel and Outlook",
      "Confident communication and interpersonal skills",
      "Ability to build trust and maintain client relationships",
      "Organised, detail-oriented and goal-driven",
      "Any degree; Business, Marketing or Humanities preferred",
    ],
    responsibilities: [
      "Explain visa requirements, processes and documentation for different countries.",
      "Understand applicant profiles and suggest suitable visa options.",
      "Respond professionally to walk-in, phone and email enquiries.",
      "Coordinate with the documentation team for smooth processing.",
      "Maintain accurate client records and follow up on enquiries.",
    ],
  },
  {
    number: "02", type: "DOCUMENTATION", title: "Visa Documentation Executive", subtitle: "Application Support",
    salary: "₹15,000 – ₹18,000",
    overview: "Be part of the team that makes every application clear, complete and well organised. Help prepare and review documents while coordinating with counselors and clients.",
    skills: [
      "Freshers can apply", "Strong attention to detail and organisation",
      "Good written communication skills",
      "Comfortable with MS Word, Excel and Outlook",
      "Able to work independently and collaboratively",
      "Any degree; Business, Commerce or Humanities preferred",
    ],
    responsibilities: [
      "Assist in preparing and reviewing visa applications and supporting documents.",
      "Coordinate with Visa Counselors to check document completeness.",
      "Maintain organised and up-to-date client files.",
      "Track application progress and communicate updates.",
      "Help ensure applications are prepared within required timelines.",
    ],
  },
];

function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function CareerPage() {
  const pageUrl = metadata.alternates.canonical;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.globalvisainternationals.com" },
      { "@type": "ListItem", position: 2, name: "Careers", item: pageUrl },
    ],
  };
  const organizationJsonLd = {
    "@context": "https://schema.org", "@type": "Organization",
    name: "Global Visa Internationals", url: "https://www.globalvisainternationals.com",
    logo: "https://www.globalvisainternationals.com/gvilogo.png",
    description: "Global Visa Internationals offers immigration and visa consulting services worldwide.",
    sameAs: [
      "https://www.facebook.com/globalvisainternationals/",
      "https://www.instagram.com/globalvisa_internationals/",
      "https://www.linkedin.com/company/global-visa-internationals/",
      "https://x.com/GLOBALVISA1505",
      "https://www.youtube.com/@globalVisaInternationals",
    ],
    contactPoint: { "@type": "ContactPoint", telephone: "+91-7022213466", contactType: "HR Department", areaServed: "IN", availableLanguage: ["English"] },
  };

  return (
    <main className={styles.careerPage}>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={organizationJsonLd} />

      <section className={styles.hero}>
        <div className={styles.heroImage} aria-hidden="true" />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}><span /> CAREERS AT GLOBAL VISA INTERNATIONALS</p>
          <h1>Build a career that opens <em>new horizons.</em></h1>
          <p className={styles.heroCopy}>Be part of a team that helps people move closer to their global dreams. Bring your curiosity, communication skills and ambition.</p>
          <a className={styles.primaryButton} href="#open-positions">Explore opportunities <span aria-hidden="true">↘</span></a>
        </div>
        <div className={styles.heroFoot}><span>GROW WITH US</span><span>LEARN · CONTRIBUTE · MAKE AN IMPACT</span></div>
      </section>

      <section className={styles.intro}>
        <div className={styles.introLabel}><span className={styles.smallLine} /> YOUR NEXT CHAPTER</div>
        <div className={styles.introContent}>
          <h2>Good work starts with <em>good people.</em></h2>
          <p>At Global Visa Internationals, our work is built around people, trust and the details that matter. If you enjoy helping others, learning something new and taking ownership of your work, we would love to hear from you.</p>
          <div className={styles.valueRow}>
            <div><strong>01</strong><span>People-first<br />approach</span></div>
            <div><strong>02</strong><span>Learn as you<br />grow</span></div>
            <div><strong>03</strong><span>Meaningful<br />work</span></div>
          </div>
        </div>
      </section>

      <section className={styles.positions} id="open-positions">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrowDark}>FIND YOUR PLACE</p><h2>Explore open <em>positions.</em></h2></div>
          <p className={styles.sectionAside}>Start your professional journey with a role that matches your strengths and interests.</p>
        </div>
        <div className={styles.roleList}>
          {roles.map((role) => (
            <article className={styles.roleCard} key={role.number}>
              <div className={styles.roleTop}><span className={styles.roleNumber}>{role.number}</span><span className={styles.roleType}>{role.type}</span></div>
              <div className={styles.roleMain}>
                <div className={styles.roleTitleBlock}><h3>{role.title}</h3><p className={styles.roleSubtitle}>{role.subtitle}</p></div>
                <div className={styles.roleSummary}>
                  <p>{role.overview}</p>
                  <div className={styles.salary}><span>MONTHLY SALARY</span><strong>{role.salary}</strong></div>
                </div>
              </div>
              <div className={styles.roleDetails}>
                <div><h4>What you bring</h4><ul>{role.skills.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><h4>What you will do</h4><ul>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
              </div>
              <a className={styles.textLink} href="#apply">Apply for this role <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <p className={styles.roleNote}>Both positions are full-time roles. Freshers are welcome to apply.</p>
      </section>

      <section className={styles.apply} id="apply">
        <div className={styles.applyBackdrop} />
        <div className={styles.applyInner}>
          <div className={styles.applyIntro}>
            <p className={styles.eyebrow}>TAKE THE FIRST STEP</p>
            <h2>Ready to make your <em>move?</em></h2>
            <p>Tell us a little about yourself. Share your details and our team can review your application for the role that best fits your profile.</p>
            <div className={styles.applyContact}><span className={styles.contactIcon}>✳</span><div><span>HAVE A QUESTION?</span><a href="tel:+917022213466">+91 70222 13466</a></div></div>
            <p className={styles.applyFootnote}>We appreciate your interest in joining Global Visa Internationals.</p>
          </div>
          <div className={styles.formCard}>
            <div className={styles.formCardHead}><div><span className={styles.formKicker}>APPLICATION FORM</span><h3>Apply to join us</h3></div><span className={styles.formMark}>GVI<span>.</span></span></div>
            <p className={styles.formIntro}>Complete the form below and submit your application.</p>
            <div className={styles.formComponent}><CareerPageForm /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
