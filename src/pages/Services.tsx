import { Server, Database, Cloud, Shield, Cpu, Globe, HardDrive, Lock } from 'lucide-react'

const services = [
  {
    id: 'hosting',
    symbol: 'VPS',
    name: 'Cloud Hosting',
    icon: Server,
    description: 'High-performance virtual private servers with dedicated resources.',
    features: [
      'Dedicated vCPU and RAM',
      'NVMe SSD storage',
      'Private networking',
      'Automated backups',
      'One-click deployments',
      'SSH and console access',
    ],
    status: 'Coming Soon',
  },
  {
    id: 'storage',
    symbol: 'S3',
    name: 'Secure Storage',
    icon: Database,
    description: 'S3-compatible object storage with end-to-end encryption.',
    features: [
      'E2E encrypted at rest',
      'S3-compatible API',
      'Versioning and lifecycle',
      'Cross-region replication',
      'CDN integration',
      'Access control policies',
    ],
    status: 'Coming Soon',
  },
  {
    id: 'compute',
    symbol: 'GPU',
    name: 'Compute Services',
    icon: Cpu,
    description: 'GPU instances and serverless functions for AI workloads.',
    features: [
      'NVIDIA GPU instances',
      'Serverless functions',
      'Container orchestration',
      'Auto-scaling',
      'Batch processing',
      'ML model serving',
    ],
    status: 'Coming Soon',
  },
  {
    id: 'edge',
    symbol: 'CDN',
    name: 'Edge Network',
    icon: Globe,
    description: 'Global CDN with edge computing and DDoS protection.',
    features: [
      '200+ edge locations',
      'Edge compute workers',
      'DDoS mitigation',
      'SSL/TLS termination',
      'HTTP/3 support',
      'Real-time analytics',
    ],
    status: 'Coming Soon',
  },
  {
    id: 'database',
    symbol: 'DB',
    name: 'Managed Databases',
    icon: HardDrive,
    description: 'Fully managed PostgreSQL, Redis, and document databases.',
    features: [
      'PostgreSQL, Redis, MongoDB',
      'Automatic failover',
      'Point-in-time recovery',
      'Read replicas',
      'Connection pooling',
      'Query analytics',
    ],
    status: 'Coming Soon',
  },
  {
    id: 'security',
    symbol: 'ZK',
    name: 'Zero-Knowledge',
    icon: Lock,
    description: 'Privacy infrastructure with zero-knowledge proofs.',
    features: [
      'ZK identity verification',
      'Private compute enclaves',
      'Secure multi-party computation',
      'Homomorphic encryption',
      'Audit logging',
      'Compliance tools',
    ],
    status: 'Coming Soon',
  },
]

export function Services() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Cloud Services</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Privacy-first infrastructure services designed for the Persian community.
              All services feature end-to-end encryption and zero-knowledge architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div key={service.id} id={service.id} className="glass-card p-6 hover:border-pars-gold/30 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pars-gold/20 to-pars-bronze/20 flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-6 h-6 text-pars-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{service.name}</h3>
                      <span className="text-pars-gold text-sm">{service.symbol}</span>
                    </div>
                    <p className="text-white/60 text-sm mb-4">{service.description}</p>
                    <ul className="grid grid-cols-2 gap-2 text-sm mb-4">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-white/70">
                          <Shield className="w-3 h-3 text-pars-gold flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-block px-3 py-1 bg-pars-gold/10 text-pars-gold text-xs rounded-full">
                      {service.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Enterprise Section */}
          <div className="mt-12 p-8 border border-pars-gold/20 rounded-lg bg-pars-gold/5">
            <div className="flex items-center gap-3 mb-4">
              <Cloud className="w-8 h-8 text-pars-gold" />
              <h3 className="font-bold text-2xl">Enterprise Solutions</h3>
            </div>
            <p className="text-white/60 mb-6 max-w-2xl">
              Need custom infrastructure solutions? Our enterprise team can help design
              and deploy private cloud environments, hybrid setups, and dedicated clusters.
            </p>
            <a
              href="mailto:enterprise@parsis.cloud"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
