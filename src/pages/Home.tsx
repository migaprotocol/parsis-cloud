import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Server, Database, Cloud, Code, Zap } from 'lucide-react'

const stats = [
  { label: 'Uptime', value: '99.9%', change: 'SLA guaranteed' },
  { label: 'Data Centers', value: '5', change: 'Global' },
  { label: 'Active Users', value: '0', change: 'Coming soon' },
  { label: 'Services', value: '4', change: 'Core offerings' },
]

const features = [
  {
    icon: Server,
    title: 'Cloud Hosting',
    description: 'High-performance VPS and dedicated servers with global edge locations. Deploy your applications anywhere.',
  },
  {
    icon: Database,
    title: 'Secure Storage',
    description: 'End-to-end encrypted object storage and databases. Your data remains private and sovereign.',
  },
  {
    icon: Cloud,
    title: 'Compute Services',
    description: 'Scalable compute resources for AI workloads, containerized apps, and serverless functions.',
  },
  {
    icon: Shield,
    title: 'Privacy-First',
    description: 'Zero-knowledge architecture. We cannot see your data even if compelled. True privacy by design.',
  },
  {
    icon: Code,
    title: 'Developer Tools',
    description: 'CLI tools, SDKs, and APIs for seamless integration. Deploy with one command.',
  },
  {
    icon: Zap,
    title: 'Edge Network',
    description: 'Global CDN with edge computing capabilities. Low latency access from anywhere in the world.',
  },
]

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pars-gold/10 border border-pars-gold/20 mb-8">
            <span className="text-pars-gold text-sm font-medium">PARSIS Infrastructure</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Secure Cloud Infrastructure</span>
          </h1>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
            Privacy-first cloud services for the Persian community - hosting, storage, and compute
            powered by the MIGA Protocol.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Explore Services
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 transition-colors"
            >
              Documentation
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
                <p className="text-pars-gold text-xs mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Privacy-First Architecture
            </h2>
            <div className="bg-pars-deep/50 rounded-lg p-6 font-mono text-center mb-6">
              <p className="text-xl md:text-2xl text-pars-gold">
                E2E Encryption + Zero-Knowledge + Decentralized Storage
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-pars-gold font-semibold mb-2">Client-Side Encryption</p>
                <p className="text-white/70 text-sm">
                  All data encrypted before leaving your device. Keys never touch our servers.
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Distributed Storage</p>
                <p className="text-white/70 text-sm">
                  Data sharded across multiple regions. No single point of failure or access.
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Sovereign Data</p>
                <p className="text-white/70 text-sm">
                  You own your data. Export or delete anytime with cryptographic proof.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Cloud Services</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6">
                <feature.icon className="w-10 h-10 text-pars-gold mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to build?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Join the waitlist for early access to PARSIS Cloud services.
            Launch your infrastructure on a platform that respects your privacy.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity glow-gold"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
