import { Footer, Header } from "../_components/marketing";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import "../home-figma.css";
import { ContactForm } from "@/components/ContactForm";
import { figmaAssets } from "@/content/site";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("Let's Talk", "Ready to build what's next? Tell HYBR where you are, what you are trying to solve and what you want to move faster. Book a strategy call.", "/contact");

const contactDetails = [
  ["Address", "6th Floor, Landmark Towers, 5 Water Corporation Drive, Victoria Island, Lagos, Nigeria"],
  ["Phone", "+234 201 236 6363"],
  ["Email", "hello@hybrgroup.net"],
] as const;

export default function ContactPage() {
  return (
    <main className="provisional-page contact-page">
      <Header />
      <section className="provisional-hero provisional-hero--compact">
        <div className="provisional-shell">
          <h1 className="provisional-title">Let&apos;s Talk</h1>
          <p className="provisional-subtitle">
            Ready to build what&apos;s next? Tell us where you are, what you are trying to
            solve, and what you want to move faster.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="provisional-shell">
          <div className="contact-panel">
            <div className="contact-copy">
              <p className="provisional-kicker">Build Innovation that Works, with Us</p>
              <h2>Book a strategy call or send us a note.</h2>
              <p>
                Have a challenge, idea or growth opportunity? Let&apos;s unpack it together.
              </p>
              <div className="provisional-media contact-media">
                <img alt="" src={figmaAssets.figmaBusinessPartners} />
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="contact-details-section">
        <div className="provisional-shell contact-detail-grid">
          {contactDetails.map(([label, detail]) => (
            <article className="contact-detail-card" key={label}>
              <p>{label}</p>
              <span>{detail}</span>
            </article>
          ))}
        </div>
      </section>
      {/* 21 Dec (Fawaz): the same testimonial section as the homepage (markup, classes and styles), so the two match.
          Wrapped in homepage-live because the homepage styles are scoped to it. The homepage's "Book A Strategy Call"
          button is left out: this page is where it leads. */}
      <div className="homepage-live contact-home-testimonials bg-white text-black">
        <section className="home-band home-testimonials-section px-6 py-24" aria-labelledby="contact-testimonials-title">
          <div className="home-testimonials-wrap mx-auto text-center">
            <p className="home-section-label text-sm font-semibold uppercase tracking-normal text-current md:text-[20px]">
              Testimonials
            </p>
            <h2 className="home-testimonials-title mt-2 font-display font-medium" id="contact-testimonials-title">
              Hear from Our Clients.
            </h2>
            <p className="home-testimonials-copy mx-auto mt-4">
              Our clients trust HYBR to bring clarity to complex opportunities,
              build customer evidence, and turn innovation into practical growth.
              Hear what they have to say about working with us.
            </p>
            <TestimonialsCarousel />
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
