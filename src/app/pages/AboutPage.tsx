import { motion } from 'motion/react';
import {
  Flag,
  Telescope,
  Server,
  ShieldCheck,
  Factory,
  Coins,
  Cpu,
  Bot,
  Scale
} from 'lucide-react';
import { Button } from '../components/Button';

export function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] lg:min-h-[60vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Engineering the Infrastructure <br className="hidden lg:block" /> Behind Intelligent Enterprises
            </h1>
            <p className="text-muted-foreground text-lg sm:text-2xl max-w-3xl mx-auto">
              AI is not magic. It is engineering.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">Who We Are</h2>
              <div className="space-y-6 text-muted-foreground text-base sm:text-lg leading-relaxed">
                <p className="font-semibold text-foreground text-lg sm:text-xl">
                  Ragnild Technologies is an AI infrastructure engineering firm focused on helping mid-market enterprises move from AI experimentation to production deployment.
                </p>
                <p>
                  We don't write whitepapers about AI's potential. We build the cloud-native infrastructure, orchestration layers, and cost intelligence platforms that make AI workloads run reliably at scale.
                </p>
                <p>
                  Our team comes from a background of building production systems—not proof-of-concepts. We know what breaks under load. We know where costs spiral.
                </p>
                <p>
                  We serve enterprises ready to treat AI as critical infrastructure, not as an experimental side project.
                </p>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="p-6 sm:p-8 bg-card border border-border rounded-2xl hover:border-primary transition-colors group">
                    <Server className="text-primary mb-4 group-hover:scale-110 transition-transform" size={40} />
                    <div className="text-foreground font-bold text-lg mb-2">Infrastructure First</div>
                    <div className="text-muted-foreground text-sm">Cloud-native architecture from day one</div>
                  </div>
                  <div className="p-6 sm:p-8 bg-card border border-border rounded-2xl hover:border-primary transition-colors group">
                    <ShieldCheck className="text-indigo-500 mb-4 group-hover:scale-110 transition-transform" size={40} />
                    <div className="text-foreground font-bold text-lg mb-2">Security Built-in</div>
                    <div className="text-muted-foreground text-sm">Enterprise-grade governance & safety</div>
                  </div>
                </div>
                <div className="space-y-6 sm:mt-12">
                  <div className="p-6 sm:p-8 bg-card border border-border rounded-2xl hover:border-primary transition-colors group">
                    <Factory className="text-purple-500 mb-4 group-hover:scale-110 transition-transform" size={40} />
                    <div className="text-foreground font-bold text-lg mb-2">Production Scale</div>
                    <div className="text-muted-foreground text-sm">Built for real-world enterprise workloads</div>
                  </div>
                  <div className="p-6 sm:p-8 bg-card border border-border rounded-2xl hover:border-primary transition-colors group">
                    <Coins className="text-green-500 mb-4 group-hover:scale-110 transition-transform" size={40} />
                    <div className="text-foreground font-bold text-lg mb-2">Cost Intelligent</div>
                    <div className="text-muted-foreground text-sm">FinOps embedded in every system we design</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">Our Approach</h2>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto">
              Three pillars that define how we engineer AI systems
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 sm:p-10 bg-card border border-border rounded-2xl text-center group hover:border-primary transition-colors"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-indigo-600 to-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                <Cpu className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Build</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We engineer cloud-native AI infrastructure using Kubernetes, MLOps pipelines, and GPU-optimized architectures.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 sm:p-10 bg-card border border-border rounded-2xl text-center group hover:border-primary transition-colors"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                <Bot className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Scale</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We deploy AI automation systems and voice agents that handle complex workflows autonomously at enterprise scale.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 sm:p-10 bg-card border border-border rounded-2xl text-center group hover:border-primary transition-colors sm:col-span-2 lg:col-span-1"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                <Scale className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Govern</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We provide real-time AI cost intelligence through AstraFin AI, giving complete visibility into GPU burn rates and spending.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 sm:p-10 bg-gradient-to-br from-card to-background border-2 border-primary/20 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-primary"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform">
                  <Flag size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground">Mission</h3>
              </div>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                To engineer scalable, secure, and cost-intelligent AI systems that move enterprises from experimentation to production.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 sm:p-10 bg-gradient-to-br from-card to-background border-2 border-purple-500/20 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-purple-500"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500 group-hover:scale-110 transition-transform">
                  <Telescope size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground">Vision</h3>
              </div>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                To eliminate chaos from enterprise AI by setting the standard for AI infrastructure engineering.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">Who We Serve</h2>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto">
              We work with mid-market enterprises serious about production AI
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Healthcare', description: 'Patient care automation & clinical workflows' },
              { title: 'Finance', description: 'Risk modeling & compliance systems' },
              { title: 'Technology', description: 'SaaS platforms & AI-powered products' },
              { title: 'Logistics', description: 'Supply chain optimization & routing' },
            ].map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary hover:shadow-lg hover:shadow-primary/5 transition-all text-center lg:text-left"
              >
                <h4 className="text-foreground font-bold text-lg mb-2">{industry.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{industry.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-600/10 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">Let's Build Something <br className="hidden sm:block" /> Production-Grade</h2>
            <p className="text-muted-foreground text-lg sm:text-xl mb-12 max-w-2xl mx-auto">
              Ready to move from AI experiments to production systems?
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button className="w-full sm:w-auto px-10 py-4 text-lg shadow-xl shadow-primary/20">Schedule a Consultation</Button>
              <Button variant="outline" href="/" className="w-full sm:w-auto px-10 py-4 text-lg border-2">Back to Home</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}