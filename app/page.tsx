import MailchimpForm from './components/MailchimpForm';
import ColorPalette from './components/ColorPalette';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 1rem" }}>
          <h1 className="display-hero" style={{ margin: "0.3rem 0 1rem" }}>
            The next-generation consumer brand
          </h1>

          <p className="body-lead">
            Engineered for the <a href="/index/identity-driven-future">identity-driven future.</a>
          </p>
        </div>
      </section>

      <ColorPalette />

      <section className="section" style={{ marginTop: "3rem", borderTop: "1px solid var(--border)", paddingTop: "2rem" }}>
        <MailchimpForm />
      </section>
    </main>
  );
}
