import styles from "./Footer.module.css";

// The four dropdown headings at the top of the footer.
const menus = ["A App", "For businesses", "About A", "Rewards and promotions"];

// Social media icons (orange circles in public/icons).
const socials = [
  { name: "Facebook", icon: "/icons/facebook.png" },
  { name: "Instagram", icon: "/icons/instagram.png" },
  { name: "LinkedIn", icon: "/icons/linkedin.png" },
  { name: "TikTok", icon: "/icons/tiktok.png" },
];

// Small links near the bottom. They open our own project pages
// (plain HTML files in M5-frontend/public), not A's real policies.
const legalLinks = [
  { label: "Privacy", href: "/privacy.html" },
  { label: "Terms of use", href: "/terms.html" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* .inner holds everything. On a wide footer it turns into 3 columns
          (see the @container rule at the end of Footer.module.css). */}
      <div className={styles.inner}>
        {/* 1. Dropdown menus.
            <details> opens and closes by itself, no JavaScript needed.
            TODO: add the links that go inside each menu. */}
        <nav aria-label="Footer">
          {menus.map((menu) => (
            <details key={menu} className={styles.menu}>
              <summary className={styles.menuTitle}>
                {menu}
                <img
                  src="/icons/chevron.png"
                  alt=""
                  className={styles.chevron}
                />
              </summary>
            </details>
          ))}
        </nav>

        <hr className={styles.divider} />

        {/* Socials, app title and badges are wrapped in one div,
            so on desktop they sit together in the right-hand column. */}
        <div className={styles.appColumn}>
          {/* 2. Social media icons. TODO: add the real page links */}
          <div className={styles.socials}>
            {socials.map((social) => (
              <a key={social.name} href="#" aria-label={social.name}>
                <img src={social.icon} alt="" className={styles.socialIcon} />
              </a>
            ))}
          </div>

          {/* 3. App store badges */}
          <h2 className={styles.appTitle}>Get the A App</h2>
          <div className={styles.appBadges}>
            <a href="#">
              <img
                src="/icons/Google-Play.png"
                alt="Get it on Google Play"
                className={styles.badge}
              />
            </a>
            <a href="#">
              <img
                src="/icons/App-Store.png"
                alt="Download on the App Store"
                className={styles.badge}
              />
            </a>
          </div>
        </div>

        {/* 4. Legal links and disclaimer */}
        <ul className={styles.legalList}>
          {legalLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={styles.legalLink}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Wrapped in one div so both lines share the "copy" grid area on desktop. */}
        <div className={styles.copyright}>
          {/* Disclaimer for the student project. The A name, logo and images are
    original/placeholder assets, so we say plainly what this is. */}
          <p>
            Student concept project made for Mission Ready. This is a fictional
            brand and is not affiliated with or endorsed by any fuel company.
            Station locations and prices shown are example data.
          </p>
          {/* Our station locations and addresses come from OpenStreetMap.
              Its licence (ODbL) says we must credit it like this. */}
          <p className={styles.dataCredit}>
            Station locations and addresses ©{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
              className={styles.legalLink}>
              OpenStreetMap contributors
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
