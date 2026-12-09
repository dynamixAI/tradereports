// links at the bottom of every page
export function Footer() {
  return (
    <footer className="foot">
      <span>© 2026 DynamixAI</span>
      <a href="/guides/">Guides</a>
      <a href="/help">Help</a>
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
      <a href="/storage">Cookies and storage</a>
      <a href="/accessibility">Accessibility</a>
      <a href="/contact">Contact</a>
      <a href="/about">About</a>
      <a href="/licences">Licences</a>
      {/* SaaSHub badge: our own copy of the image, so nothing loads from their site */}
      <a
        className="foot-badge"
        href="https://www.saashub.com/tradereports-co-uk?utm_source=badge&utm_campaign=badge&utm_content=tradereports-co-uk&badge_variant=color&badge_kind=approved"
        target="_blank"
        rel="noopener"
      >
        <img
          src="/saashub-approved.png"
          alt="TradeReports.co.uk approved on SaaSHub"
          width="150"
          height="50"
        />
      </a>
    </footer>
  );
}
