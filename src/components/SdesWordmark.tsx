/**
 * SDOES wordmark matching the live site:
 * S (violet) · D (blue) · O E (blinking red) · S (cyan).
 * Colour and size are inherited from the surrounding slot (.nav__wordmark, .footer__wordmark).
 */
export default function SdesWordmark() {
  return (
    <span className="sdes-wordmark" role="img" aria-label="SDOES">
      <span className="sdes-logo-letter-s1" aria-hidden="true">S</span>
      <span className="sdes-logo-letter-d" aria-hidden="true">D</span>
      <span className="sdes-logo-letter-e" aria-hidden="true">O</span>
      <span className="sdes-logo-letter-e" aria-hidden="true">E</span>
      <span className="sdes-logo-letter-s2" aria-hidden="true">S</span>
    </span>
  );
}
