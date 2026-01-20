import { ExternalLink } from 'lucide-react'

const serviceLinks = [
  { href: '/services#hosting', label: 'Cloud Hosting' },
  { href: '/services#storage', label: 'Secure Storage' },
  { href: '/services#compute', label: 'Compute' },
  { href: '/services#edge', label: 'Edge Network' },
]

const parsisLinks = [
  { href: 'https://parsis.network', label: 'Network' },
  { href: 'https://parsis.id', label: 'Identity' },
  { href: 'https://pars.ngo', label: 'Governance' },
  { href: 'https://github.com/parsis', label: 'GitHub' },
]

const resourceLinks = [
  { href: '/docs', label: 'Documentation' },
  { href: '/docs#api', label: 'API Reference' },
  { href: '/docs#cli', label: 'CLI Tools' },
  { href: 'https://status.parsis.cloud', label: 'Status' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-pars-deep py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">PARSIS Ecosystem</h4>
            <ul className="space-y-2">
              {parsisLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Resources</h4>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm flex items-center gap-1"
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                    {link.href.startsWith('http') && <ExternalLink className="w-3 h-3" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Regions</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Europe (Frankfurt)</li>
              <li>North America (Virginia)</li>
              <li>Asia Pacific (Singapore)</li>
              <li>Middle East (Dubai)</li>
              <li>South America (Sao Paulo)</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl gradient-text font-bold">PARSIS</span>
            <span className="text-white/40">|</span>
            <span className="text-white/60 text-sm">Cloud</span>
          </div>
          <p className="text-white/40 text-sm">
            2026 PARSIS Cloud. Part of the MIGA ecosystem.
          </p>
        </div>
      </div>
    </footer>
  )
}
