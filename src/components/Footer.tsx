export const Footer = (): JSX.Element => (
  <footer className="app-footer">
    {/* a new tab, so that reading it doesn't interrupt a round */}
    <a href="/credits.html" target="_blank" rel="noreferrer">
      Credits and licenses <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  </footer>
);
