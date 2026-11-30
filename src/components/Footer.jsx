// Every link previously pointed to the same "/#contact" href regardless of
// label — clicking "Gallery" or "FAQ" from the footer landed on the contact
// form, not Gallery or FAQ. Each link now goes to its actual section.
// Collections all point to #products (individual product tabs aren't
// URL-addressable — that would need a small feature, not a polish fix).
const footerLinks = {
  Collections: [
    { label: 'Soft Touch Lashes',        href: '/soft-touch-lashes-wholesale' },
    { label: '3D Luxe Lashes',           href: '/3d-luxe-volume-lashes-wholesale' },
    { label: 'Faux Mink - Protein Silk', href: '/faux-mink-lashes-wholesale' },
    { label: 'Classic Human Hair',       href: '/human-hair-lashes-wholesale' },
  ],
  Production: [
    { label: 'Eyelashes from Indonesia',        href: '/' },
    { label: 'Eyelash manufacturer Indonesia',  href: '/eyelash-manufacturer-indonesia' },
    { label: 'Private label eyelashes',         href: '/private-label-eyelashes' },
    { label: 'Eyelash OEM Indonesia',           href: '/eyelash-oem-indonesia' },
    { label: 'Custom eyelashes',                href: '/custom-eyelashes' },
    { label: 'Wholesale eyelashes',             href: '/wholesale-eyelashes' },
    { label: 'Manufacturer in Purbalingga',     href: '/eyelash-manufacturer-purbalingga' },
    { label: 'Handmade eyelashes',              href: '/handmade-eyelashes' },
    { label: 'Low MOQ eyelash manufacturer',    href: '/low-moq-eyelash-manufacturer' },
    { label: 'Eyelash distributor Indonesia',   href: '/eyelash-distributor-indonesia' },
    { label: 'Manufacturer for new brands',     href: '/eyelash-manufacturer-for-new-brands' },
    { label: 'Export and shipping',               href: '/eyelash-manufacturer-export-shipping' },
  ],
  Company: [
    { label: 'About',              href: '/#about' },
    { label: 'Production process',    href: '/#process' },
    { label: 'Gallery',               href: '/#gallery' },
    { label: 'Before you order',      href: '/#before-you-order' },
    { label: 'Guides',                href: '/blog' },
  ],
  Support: [
    { label: 'Wholesale inquiry',     href: '/#contact' },
    { label: 'Sample request',        href: '/eyelash-samples-catalogue-request' },
    { label: 'Shipping and lead times', href: '/#faq' },
    { label: 'FAQ',                   href: '/#faq' },
  ],
}

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo-mci-192.webp" alt="MCI Eyelashes" width="192" height="196" loading="lazy" decoding="async" />
            </div>
            <p className="footer-tagline">
              Wholesale eyelash collections made in Purbalingga, Indonesia, for salons, spas, and distributors. MOQ 100 pairs per style. Free samples on catalog styles.
            </p>
            <div className="footer-contact">
              <a href="mailto:denis@mci-eyelashes.com">denis@mci-eyelashes.com</a>
              <span>Purbalingga, Indonesia</span>
            </div>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <h2 className="footer-link-title">{group}</h2>
                {links.map(({ label, href }) => (
                  <a key={label} href={href} className="footer-link">{label}</a>
                ))}
              </div>
            ))}
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Copyright {YEAR} MCI Eyelashes - Est. 2019 - Purbalingga, Central Java, Indonesia</span>
        <span>Worldwide wholesale - mci-eyelashes.com</span>
      </div>
    </footer>
  )
}
