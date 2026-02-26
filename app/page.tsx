'use client'

import { ArrowRight, Activity, Shield, Brain, TrendingUp, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-secondary-200">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Activity className="w-6 h-6 text-primary-600" />
              <span className="text-xl font-semibold text-secondary-900">Soma</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-secondary-600 hover:text-secondary-900 transition-colors">Features</a>
              <a href="#how-it-works" className="text-secondary-600 hover:text-secondary-900 transition-colors">How It Works</a>
              <a href="#about" className="text-secondary-600 hover:text-secondary-900 transition-colors">About</a>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="btn btn-outline touch-friendly hidden sm:inline-flex">
                Sign In
              </Link>
              <Link href="/dashboard" className="btn btn-primary touch-friendly">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6"
            >
              <Shield className="w-4 h-4 mr-2" />
              Privacy-First Clinical Reasoning
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary-900 mb-6 leading-tight">
              Disease is not a state.
              <br />
              <span className="text-gradient">It&apos;s a deviation over time.</span>
            </h1>
            
            <p className="text-xl text-secondary-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Soma is a longitudinal diagnostic co-pilot that asks &ldquo;What has changed, compared to you, 
              and why does that matter now?&rdquo;—not &ldquo;What&apos;s wrong today?&rdquo;
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/dashboard" className="btn btn-primary touch-friendly text-lg px-8 py-4">
                Start Your Health Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="#how-it-works" className="btn btn-outline touch-friendly text-lg px-8 py-4">
                Learn More
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-secondary-500"
            >
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-success-600 mr-2" />
                HIPAA Compliant
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-success-600 mr-2" />
                FDA CDS Ready
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-success-600 mr-2" />
                Privacy-First Architecture
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
              Why Soma Is Fundamentally Different
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Most AI health apps are symptom translators. Soma is a trajectory analyzer.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
              The Longitudinal Health Graph
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Soma reasons over relationships and change, not just facts.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {howItWorks.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-secondary-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Transform Your Health Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join Soma today and experience the future of longitudinal health tracking.
            </p>
            <Link href="/dashboard" className="btn bg-white text-primary-600 hover:bg-primary-50 touch-friendly text-lg px-8 py-4 inline-flex items-center">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-900 text-secondary-300 py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Activity className="w-6 h-6 text-primary-400" />
                <span className="text-lg font-semibold text-white">Soma</span>
              </div>
              <p className="text-sm">
                A privacy-first, continuously learning clinical reasoning companion.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="/dashboard" className="hover:text-white transition-colors">Dashboard</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-secondary-800 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Soma. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

const features = [
  {
    icon: TrendingUp,
    title: 'Earlier Detection',
    description: 'Identify deviations from your personal baseline before symptoms appear, enabling proactive health management.',
  },
  {
    icon: Shield,
    title: 'Fewer False Alarms',
    description: 'By understanding your unique patterns, Soma reduces unnecessary alerts while catching what matters.',
  },
  {
    icon: Brain,
    title: 'Higher Clinician Trust',
    description: 'Explainable reasoning and longitudinal context help clinicians make better-informed decisions faster.',
  },
  {
    icon: Activity,
    title: 'Longitudinal Health Graph',
    description: 'A continuously updated graph that connects physiological, clinical, behavioral, and environmental data over time.',
  },
  {
    icon: Shield,
    title: 'Privacy-First',
    description: 'Edge processing ensures your sensitive health data stays on your device, with minimal cloud exposure.',
  },
  {
    icon: CheckCircle2,
    title: 'Regulatory Ready',
    description: 'Designed for FDA CDS compliance and NHS integration from day one, with explainable AI by default.',
  },
]

const howItWorks = [
  {
    title: 'Continuous Data Collection',
    description: 'Seamlessly integrate data from wearables, clinical records, and your own observations to build your unique health profile.',
  },
  {
    title: 'Pattern Recognition',
    description: 'Advanced algorithms analyze your longitudinal health graph to identify meaningful deviations and relationships.',
  },
  {
    title: 'Clinical Reasoning',
    description: 'Soma generates differential diagnoses with clear explanations, considering your personal history and clinical evidence.',
  },
  {
    title: 'Actionable Insights',
    description: 'Receive clear, interpretable clinical briefs that help you and your healthcare providers make informed decisions.',
  },
]
