import { Check, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Perfect for developers and small projects.',
    features: [
      '1 VPS instance (1 vCPU, 1GB RAM)',
      '10 GB object storage',
      '100 GB bandwidth',
      'Community support',
      'Basic monitoring',
    ],
    cta: 'Join Waitlist',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For growing teams and production workloads.',
    features: [
      '5 VPS instances',
      '100 GB object storage',
      '1 TB bandwidth',
      'Priority support',
      'Advanced monitoring',
      'Auto-scaling',
      'Custom domains',
    ],
    cta: 'Join Waitlist',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For organizations with complex requirements.',
    features: [
      'Unlimited instances',
      'Unlimited storage',
      'Unlimited bandwidth',
      'Dedicated support',
      'SLA guarantee',
      'Private networking',
      'Compliance tools',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

const computePricing = [
  { type: 'vCPU (shared)', price: '$0.005/hour' },
  { type: 'vCPU (dedicated)', price: '$0.02/hour' },
  { type: 'RAM', price: '$0.005/GB/hour' },
  { type: 'NVMe SSD', price: '$0.10/GB/month' },
  { type: 'GPU (A100)', price: '$2.50/hour' },
  { type: 'GPU (H100)', price: '$4.00/hour' },
]

const storagePricing = [
  { type: 'Object Storage', price: '$0.02/GB/month' },
  { type: 'Block Storage', price: '$0.08/GB/month' },
  { type: 'Bandwidth (egress)', price: '$0.01/GB' },
  { type: 'Managed PostgreSQL', price: '$15/month' },
  { type: 'Managed Redis', price: '$10/month' },
]

export function Pricing() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Simple, Transparent Pricing</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Pay only for what you use. No hidden fees, no surprises.
              All plans include end-to-end encryption and zero-knowledge architecture.
            </p>
          </div>

          {/* Plans */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`glass-card p-6 ${
                  plan.highlighted ? 'border-pars-gold/50 ring-1 ring-pars-gold/20' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 bg-pars-gold/10 text-pars-gold text-xs rounded-full mb-4">
                    <Zap className="w-3 h-3" />
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                  <span className="text-white/60">{plan.period}</span>
                </div>
                <p className="text-white/60 text-sm mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-pars-gold flex-shrink-0 mt-0.5" />
                      <span className="text-white/70">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep hover:opacity-90'
                      : 'border border-white/20 text-white hover:bg-white/5'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Pay-as-you-go */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 text-center">Pay-as-you-go Pricing</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card p-6">
                <h3 className="font-semibold text-pars-gold mb-4">Compute</h3>
                <table className="w-full">
                  <tbody>
                    {computePricing.map((item) => (
                      <tr key={item.type} className="border-b border-white/5 last:border-0">
                        <td className="py-3 text-white/70">{item.type}</td>
                        <td className="py-3 text-right font-mono">{item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold text-pars-gold mb-4">Storage & Data</h3>
                <table className="w-full">
                  <tbody>
                    {storagePricing.map((item) => (
                      <tr key={item.type} className="border-b border-white/5 last:border-0">
                        <td className="py-3 text-white/70">{item.type}</td>
                        <td className="py-3 text-right font-mono">{item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-pars-gold mb-2">Can I pay with crypto?</h4>
                <p className="text-white/60 text-sm">
                  Yes, we accept MIGA, PARS, ETH, and major stablecoins. Pay with your preferred currency.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-pars-gold mb-2">Is there a free tier?</h4>
                <p className="text-white/60 text-sm">
                  The Starter plan includes free resources for small projects and experimentation.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-pars-gold mb-2">What regions are available?</h4>
                <p className="text-white/60 text-sm">
                  We have data centers in Europe, North America, Asia Pacific, Middle East, and South America.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-pars-gold mb-2">How does billing work?</h4>
                <p className="text-white/60 text-sm">
                  Pay-as-you-go resources are billed hourly. Plans are billed monthly with no long-term commitment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
