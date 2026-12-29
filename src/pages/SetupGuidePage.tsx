import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const platforms = [
  { name: 'Windows', detail: 'Open the installer and follow the setup prompts.' },
  { name: 'macOS', detail: 'Open the installer script from the download dialog. The dialog also includes the Terminal command.' },
  { name: 'Linux', detail: 'Choose the DEB package for Debian or Ubuntu, or the RPM package for Fedora or RHEL.' },
];

export default function SetupGuidePage() {
  return <main id="site-content" className="site-frame site-guide">
    <div className="site-guide-heading">
      <h1>Set up SDES.</h1>
      <p>Install the desktop app, add browser blocking, and choose the rules for your first focus block.</p>
      <Link className="site-button site-button-primary" to="/#download-section">Get the installer <ArrowDown size={16} aria-hidden="true" /></Link>
    </div>

    <ol className="site-guide-steps">
      <li>
        <h2>Install the desktop app.</h2>
        <div className="site-guide-platforms">
          {platforms.map(({ name, detail }) => <div key={name}><h3>{name}</h3><p>{detail}</p></div>)}
        </div>
      </li>
      <li>
        <h2>Add browser blocking.</h2>
        <p>Download and extract the SDES extension ZIP into a folder you intend to keep. In your Chromium browser’s Extensions settings, enable Developer mode and choose <strong>Load unpacked</strong>. Select the extracted folder and keep it in place so the browser can load the extension again.</p>
        <a className="site-text-link" href="/sdes-browser-extension.zip" download>Download the extension ZIP <ArrowDown size={16} aria-hidden="true" /></a>
      </li>
      <li>
        <h2>Choose your focus rules.</h2>
        <p>Open Schedule in SDES. Create a work block, then choose the apps and sites you need for that task. Review the allowlist before using Strict mode, especially if you need a browser, editor, or communication app during the block.</p>
        <Link className="site-text-link" to="/#ego">Preview what EGO does <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </li>
      <li>
        <h2>Pair Android if you want mobile sync.</h2>
        <p>Install the Android companion test build and open <strong>Pair Mobile</strong> from the desktop sidebar. Follow the pairing prompts to sync focus sessions.</p>
        <a className="site-text-link" href="/sdes-mobile-companion.apk?v=1.1.0" download>Download the Android test build <ArrowDown size={16} aria-hidden="true" /></a>
      </li>
    </ol>
  </main>;
}
