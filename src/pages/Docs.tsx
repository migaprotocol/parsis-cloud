import { Book, Code, Terminal, Shield } from 'lucide-react'

const docs = [
  {
    icon: Book,
    title: 'Getting Started',
    description: 'Quick start guide for deploying your first application on PARSIS Cloud.',
    href: '#getting-started',
  },
  {
    icon: Code,
    title: 'API Reference',
    description: 'Complete REST API documentation for all PARSIS Cloud services.',
    href: '#api',
  },
  {
    icon: Terminal,
    title: 'CLI Tools',
    description: 'Command-line interface for managing your infrastructure.',
    href: '#cli',
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Security practices, encryption details, and compliance information.',
    href: '#security',
  },
]

export function Docs() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Documentation</span>
          </h1>
          <p className="text-white/60 mb-8">
            Everything you need to build on PARSIS Cloud.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {docs.map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                className="glass-card p-6 hover:border-pars-gold/30 transition-all group"
              >
                <doc.icon className="w-10 h-10 text-pars-gold mb-4 group-hover:scale-110 transition-transform" />
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold">{doc.title}</h3>
                </div>
                <p className="text-white/60">{doc.description}</p>
              </a>
            ))}
          </div>

          {/* Quick Start */}
          <div id="getting-started" className="glass-card p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Quick Start</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-pars-gold mb-2">1. Install the CLI</h3>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  curl -fsSL https://parsis.cloud/install.sh | sh
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">2. Authenticate</h3>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  parsis login
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">3. Deploy your app</h3>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  parsis deploy --region eu-frankfurt
                </code>
              </div>
            </div>
          </div>

          {/* API Reference */}
          <div id="api" className="glass-card p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">API Reference</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Base URL</h3>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  https://api.parsis.cloud/v1
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Authentication</h3>
                <p className="text-white/60 text-sm mb-2">
                  All API requests require a Bearer token in the Authorization header.
                </p>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  Authorization: Bearer YOUR_API_KEY
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Endpoints</h3>
                <div className="bg-pars-deep rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-4 text-pars-gold">Method</th>
                        <th className="text-left p-4 text-pars-gold">Endpoint</th>
                        <th className="text-left p-4 text-pars-gold">Description</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono">
                      <tr className="border-b border-white/5">
                        <td className="p-4 text-green-400">GET</td>
                        <td className="p-4">/instances</td>
                        <td className="p-4 text-white/60">List all instances</td>
                      </tr>
                      <tr className="border-b border-white/5">
                        <td className="p-4 text-blue-400">POST</td>
                        <td className="p-4">/instances</td>
                        <td className="p-4 text-white/60">Create new instance</td>
                      </tr>
                      <tr className="border-b border-white/5">
                        <td className="p-4 text-green-400">GET</td>
                        <td className="p-4">/storage/buckets</td>
                        <td className="p-4 text-white/60">List storage buckets</td>
                      </tr>
                      <tr>
                        <td className="p-4 text-blue-400">POST</td>
                        <td className="p-4">/storage/buckets</td>
                        <td className="p-4 text-white/60">Create storage bucket</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* CLI Reference */}
          <div id="cli" className="glass-card p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">CLI Commands</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <code className="bg-pars-deep px-3 py-1 rounded text-sm font-mono text-pars-gold whitespace-nowrap">
                  parsis login
                </code>
                <p className="text-white/60 text-sm">Authenticate with your PARSIS Cloud account</p>
              </div>
              <div className="flex items-start gap-4">
                <code className="bg-pars-deep px-3 py-1 rounded text-sm font-mono text-pars-gold whitespace-nowrap">
                  parsis deploy
                </code>
                <p className="text-white/60 text-sm">Deploy current directory to PARSIS Cloud</p>
              </div>
              <div className="flex items-start gap-4">
                <code className="bg-pars-deep px-3 py-1 rounded text-sm font-mono text-pars-gold whitespace-nowrap">
                  parsis instances
                </code>
                <p className="text-white/60 text-sm">List and manage your instances</p>
              </div>
              <div className="flex items-start gap-4">
                <code className="bg-pars-deep px-3 py-1 rounded text-sm font-mono text-pars-gold whitespace-nowrap">
                  parsis storage
                </code>
                <p className="text-white/60 text-sm">Manage object storage buckets</p>
              </div>
              <div className="flex items-start gap-4">
                <code className="bg-pars-deep px-3 py-1 rounded text-sm font-mono text-pars-gold whitespace-nowrap">
                  parsis logs
                </code>
                <p className="text-white/60 text-sm">Stream logs from your applications</p>
              </div>
            </div>
          </div>

          {/* Security */}
          <div id="security" className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">Security</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Encryption</h3>
                <p className="text-white/70 text-sm">
                  All data is encrypted at rest using AES-256 and in transit using TLS 1.3.
                  Object storage supports client-side encryption with keys that never leave your device.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Zero-Knowledge Architecture</h3>
                <p className="text-white/70 text-sm">
                  For sensitive workloads, our zero-knowledge infrastructure ensures that even
                  PARSIS Cloud operators cannot access your data or computation results.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Compliance</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['SOC 2', 'GDPR', 'ISO 27001', 'HIPAA'].map((cert) => (
                    <span key={cert} className="px-3 py-1 bg-pars-deep rounded-full text-sm">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
